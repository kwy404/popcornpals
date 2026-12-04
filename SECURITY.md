# Security policy

## What popcornpals protects, and how

- **Media and messages.** Video, voice, cameras, screen shares and chat travel straight between browsers over WebRTC. Every connection is encrypted with DTLS, and audio and video with SRTP. No server of ours is involved.
- **Pairing.** The six words (66 random bits) derive a meeting place and an AES-GCM key through PBKDF2. Both browsers meet on public MQTT relays and exchange the connection offer and answer sealed with that key, so the relays only see ciphertext, and a message sealed with any other key is dropped. The offer and the answer carry each side's DTLS certificate fingerprint, so the encrypted connection that opens is bound to the device that knew the words. Each invite works once (the first device that knocks with the right words gets it) and expires after 10 minutes.
- **Invite links.** The words sit in the part of the link after the `#`, which browsers never send to any server. The app reads them and clears them from the address bar at once.
- **Joining.** The six words are the only check. There is no second set of words, no host approval and no prompt: a guest who knows the words is in the room as soon as the connection opens. The other people in the room learn about the newcomer from the member who invited them, over the encrypted connections that already exist, and connect to the newcomer on their own.
- **TURN.** A TURN relay, when you add one, only forwards encrypted packets and cannot read them.

## Limits

- Whoever uses an invite first gets in. Someone who sees the words, the QR code or the link before your friend uses them (over your shoulder, in a shared chat, in a screenshot) can join in your friend's place, and nothing asks you to approve them. Share an invite only with the friend you mean, and close it and make a new one if it leaks. You will see who joined in the member list.
- Private is not anonymous: people in a room connect directly and can see each other's network address.
- Anyone in the room can record what they see or hear with another program.
- The extension can only play, pause and seek a player on pages you allow it on. It reads no account data and sends nothing to any server.

## Reporting a vulnerability

Please do not open a public issue. Use [GitHub private vulnerability reporting](https://github.com/kwy404/popcornpals/security/advisories/new) with steps to reproduce and the browser and version. You should get an answer within 7 days.
