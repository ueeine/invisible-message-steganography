# Tuckaway

Hide messages in ordinary text and images, and check text for hidden characters. It runs entirely in your browser.

**[Open Tuckaway](https://ueeine.github.io/invisible-message-steganography/)**

## What it does

- **Hide in text:** tuck a message behind an emoji or between words using invisible characters.
- **Hide in image:** hide a message or a small file in a picture, saved as a PNG.
- **Reveal:** read hidden messages from text or images.
- **Scan text:** find and strip zero-width characters, Unicode tags, direction overrides and other hidden characters, and spot fake letters such as a Cyrillic "а" in "pаypal". Characters that emoji and languages such as Persian and Hindi need are left alone.
- **Scan images:** find data attached after the end of a picture, stored text, and pixels that look heavily overwritten. This is an estimate: small or carefully scattered messages usually leave no trace.
- **Tools:** Base64, binary, hex, reversed text and SHA-256 hashes.

## Good to know

- **Use a password for anything private.** Without one, anyone with this page can read the message. A lost password cannot be recovered.
- **Send images as files.** Apps that recompress photos destroy the hidden data. So does resizing, editing or taking a screenshot.
- **Test text first.** Some apps remove invisible characters.
- **Hidden does not mean undetectable.** Specialist analysis may still notice that an image was changed, especially if most of its space is used.
- **This project has not had an independent security review.** Don't rely on it where discovery would put someone at risk.

## How it works

- Passwords use PBKDF2-SHA-256 (1,000,000 rounds) and messages are encrypted with AES-256-GCM.
- Images store data in the lowest bit of each colour channel. With a password, the data is scattered across the image with no marker.
- Every result is read back and checked before you can copy or save it.
- A content security policy blocks the page's code from sending data to other sites.

Messages made with the earlier version of this page (Steghide) still open here. This project is not related to the `steghide` command-line tool and cannot read its files.

## Run it yourself

Download `index.html` and open it in a browser. When hosted over https, it can also be installed and used offline.

## License

[MIT](LICENSE)
