# Logesh Rajagopal's portfolio

The site and PDF share the content in `profile.json`.

## Update

1. Edit `profile.json`.
2. Run `python3 build.py`.
3. Regenerate the PDF with

   ```bash
   wkhtmltopdf --enable-local-file-access --page-size A4 --margin-top 0 --margin-bottom 0 --margin-left 0 --margin-right 0 resume-print.html resume.pdf
   ```

4. Review `index.html` and `resume.pdf`, then commit the generated files with the source changes.

The site is static and can be served by GitHub Pages or any static host.
