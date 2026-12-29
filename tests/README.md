# Security and localization tests

This Android repository contains the shared client suites at `tests/` and client code at `src/`. Run from this repository's root:

```bash
npm ci
npm run test:security
npm run test:i18n
npm run build
npx cap sync android --deployment
cd android
./gradlew assembleRelease lintRelease
```

The five security suites cover authenticated messaging, signed groups and synchronization. The localization suite checks 99 security keys across eight languages. Native-device runtime acceptance is still pending.

## Cryptographic and synchronization coverage

The client security tests use the real sodium signatures,
X25519/secretbox encryption, PBKDF2 and AES-GCM. HTTP, WebSocket, identity-key
loading and encrypted-secret persistence are replaced with in-memory adapters.
They cover both copies of signed messages, message/context/signature tampering,
exact identity plaintext and AEAD binding, missing/wrong passwords, the complete
three-message mutual handshake, repeated proofs, stale challenges, unsigned
messages after pinning and substituted identity keys.

The group suite additionally covers signed, identity-pinned key distribution,
message type/sender/group/epoch/nonce/ciphertext tampering, authenticated nickname
display, concurrent key publication, revoked-member exclusion, old-key failure on
new ciphertext, multi-epoch catch-up, unsigned history labelling and account
isolation. The sync suite covers more than 100 pages, ciphertext persistence
before cursor advancement, storage/network failures and account changes.

## Upstream server integration

This repository does not contain a Rust server or MySQL fixture. Server integration tests and disposable-database setup belong to [PaperPhoneLite upstream](https://github.com/619dev/PaperPhoneLite). Run server tests from an upstream checkout following that checkout's test documentation; the client suites here use mocked transport and persistence.

## Protocol and trust model

Both contacts need a client build incorporating these changes. Older clients cannot parse the signed
header. Legacy unsigned messages are explicitly labelled before identity
verification; once a peer is pinned, unsigned messages are refused, including
old unsigned history. Pins are local, account-scoped encrypted browser secrets.
A changed identity requires a new offline password check and explicit initiation
from the contact's identity-verification action.

The existing 12-group safety-number algorithm is retained. It uses the local
identity key and the peer identity key; the password-authenticated verification
transcript also binds both identities, the sender signing key, the safety
number, a fresh challenge and the receipt of the other party's challenge.
AES-GCM encrypts exactly `paperphone.app`, with the full transcript as AAD.
Ed25519 signs the resulting encrypted private-message envelope. A green badge
requires a valid peer proof and a password-authenticated receipt for the local
challenge. A signature alone is not evidence that a previously unknown key
belongs to the intended person.

The existing registration API's `kem_pub` field actually contains an Ed25519
signing public key. The signed path uses that field as a signing key and uses
X25519 encryption rather than passing it to ML-KEM and silently falling back.
This change does not introduce working post-quantum key registration. A future
migration must add a separate signing-key field and publish real ML-KEM keys.


## Group protocol and upgrade behavior
Both the server and every client must be upgraded together. New group messages
require signatures and sender-key encryption. Existing unencrypted groups are
migrated once, and encryption cannot be disabled through the API. Available
legacy history remains readable with an explicit unsigned warning and no badge.
Existing encrypted history whose sender key was already lost before this change
cannot be recovered cryptographically.

Group authentication uses public keys published by the server and does not depend
on the private password handshake. Live messages check current membership and
epoch; historical or offline messages check the sender’s published account keys.
New group sends omit text appearance encryption; legacy history still supports it. The group message signature covers group ID, sender ID, key epoch,
client message ID, message type, identity/signing keys, nonce, nickname and
ciphertext. Only successful signature verification produces a green message badge;
missing decryption keys keep the content locked and eligible for retry. Badges are not loaded as trusted state from the plaintext message cache.

Membership changes advance a server-enforced monotonic epoch under a group row
lock. Old sender-key publications cannot authorize sends in a new epoch. Uploads
must cover exactly the current recipients, including an encrypted self copy,
and each sender can publish only once per epoch. The same lock serializes sends
and uploads against leave/kick/join. Clients retire stale keys on notification and check the durable epoch before publishing on demand at send time.
Missing member public keys prevent key distribution. New group messages use Sender Key encryption without a text appearance layer. Older group messages can still use their original text appearance password.

Historical distributions for continuing recipients are retained by epoch,
including distributions authored by members who later leave. All distributions
addressed to a departed member are removed, and membership checks prevent further
message/key downloads or sending. Rejoining starts a new membership interval.
Already-held old keys and already-read messages cannot be remotely erased from
a departed member's device; rotation prevents those keys decrypting future
messages. Group membership and ordering remain server-authoritative; this is
not an MLS membership-consensus implementation and cannot prevent an authorized
member from sharing plaintext or keys.

Catch-up uses server_seq, not session.last_active. A short database barrier
serializes message allocation/commit with sync reads so a global cursor cannot
skip an uncommitted lower sequence. The client paginates to completion, retains
ciphertexts awaiting keys, selects exact historical key versions, retries after
key/identity recovery, deduplicates replays and saves its ciphertext cache before
advancing the account-scoped cursor. Group history also paginates by immutable sequence rather than timestamps,
with no fixed total-history cap. The existing auto-delete retention remains
in effect; already-expired messages are intentionally unavailable.

## Automatic trust refresh

Opening a private profile refreshes published identity keys, rechecks the pin,
and replays relevant signed verification receipts from history. An unlocked
presentation password resumes or initiates a pending handshake automatically.
Repeated opens share an in-flight refresh and preserve the existing challenge;
automatic retries are throttled. Key changes revoke trust without replacing the
pin. Opening the group member list refreshes the member-key snapshot and checks
each member against the same trust records, without starting group-wide private
handshakes. Fresh keys propagate to existing contact caches. Both views refresh
on focus/visibility and update labels and badges on trust changes.

## Eight-language validation

Run `npm run test:i18n` from the repository root to validate all 99 security-related text keys
in Chinese, English, Japanese, Korean, French, German, Russian and Spanish.
The suite checks explicit coverage (without fallback), duplicate keys,
placeholder consistency, current-language error rendering and verbatim handling
of protocol constants and user-supplied text.


## Manual acceptance and boundaries

Use two compatible native clients to verify password setup/unlock, both directions of the handshake, profile refresh, focus/visibility refresh and changed-key rejection. Reopen profiles while verification is pending to confirm that challenges survive and retries are throttled. Send in a group with a member who has not completed private verification. Exercise leave/kick, offline reconnect and pending-key recovery. On the matching server, check one-sided friendship repair and contact refresh after adding or removing a friend. Check narrow portrait, landscape, and keyboard-open layouts. Check all eight languages, especially interpolated errors, verification prompts and the green badge's meaning.

The Android 3.2.0 (30200) release target is [GitHub Releases](https://github.com/619dev/ppl-android/releases/tag/v3.2.0), using immutable source tag `v3.2.0`. Automated client tests do not replace native-device acceptance or validate upstream Docker images. Local caches retain at most 2,000 messages per conversation; server-side auto-delete and attachment retention remain applicable. Message signing does not end-to-end encrypt uploaded file bytes, and no upgrade can recreate previously lost keys.

For mobile layout checks, open login and chat at 320, 375, 393 and 440 CSS px, then rotate to landscape. Check safe-area padding, scrolling to the login controls and access to the composer. For friendship checks, accept and remove a contact from two connected clients and verify both lists after reconnect. Seed a one-sided accepted row and run manual repair twice to check idempotence and timer preservation.

## Cache and account checks

Run `npm run test:media-cache` to verify persistent cache reuse, offline fallback, concurrent download deduplication, reuse after reconnect, and account isolation. The localization suite covers account deletion and password recovery in all eight languages.

On an isolated installation with disposable accounts, verify the inactivity settings, immediate deletion, and deadline renewal after sign-in. Verify that refresh leaves the deadline unchanged. Check that a 2FA password reset revokes existing sessions, accepts each authenticator time step once, and limits failed attempts.

See the [main README](../README_EN.md), [中文说明](../README.md), and [F-Droid release guide](../fdroid/README.md). Deployment and server migration guidance is maintained in the [upstream repository](https://github.com/619dev/PaperPhoneLite). The client suites provide regression coverage with real cryptography and mocked transport/persistence; they are not an independent audit or native-device UI test.

## 3.2.0 shared frontend acceptance

- Confirm the Profile footer reads `PaperPhoneLite v3.2.0`. Complete mutual verification and check the contact badge, signed group indicator, and pending-key and signature warning icons.
- Open the emoji picker, send an emoji, locate it in Recent, and send a sticker.
- Check the QR scanner and language picker. On Android, verify Tor still gates sign-in and password recovery.

## 3.2.0 administration and encrypted attachments

- Run `npm run test:security` for staged identity replacement and group attachment checks, including same-origin onion fetches, offline ciphertext reuse, size limits and tamper rejection.
- In the upstream repository’s `server/`, run `PP_GROUP_TEST_MYSQL_SOCKET=/path/to/isolated/mysql.sock cargo test --locked -- --include-ignored` against a disposable MySQL instance. The fixtures create temporary databases and test migration, authorization, blocked friendship repair, session revocation, second-factor login, stale device rejection and group key rotation.
- Verify that an empty `ADMIN_PASSWORD` leaves the console unavailable. On a disposable server, set a unique password, open the configured path through Tor, check both directories and reset a test account. Verify the pending state, complete login on one updated device and compare safety numbers again.
- Check locked text appearance, dismissal for one visit and per-account opt-out in Profile. Exchange group images, videos, voice notes and files between updated clients. Confirm private attachments and older group files still open.
