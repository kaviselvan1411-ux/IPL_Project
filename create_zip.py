"""
create_zip.py
Bundles IPL_Match_Data_Analysis.ipynb, matches.csv, and deliveries.csv into IPL_Data_Science_Project.zip.
"""

import zipfile
import os

files_to_zip = ['IPL_Match_Data_Analysis.ipynb', 'matches.csv', 'deliveries.csv']
zip_filename = 'IPL_Data_Science_Project.zip'

with zipfile.ZipFile(zip_filename, 'w', zipfile.ZIP_DEFLATED) as zipf:
    for f in files_to_zip:
        if os.path.exists(f):
            zipf.write(f)
            print(f"Added {f} to zip")

print(f"SUCCESS: Created {zip_filename} ({os.path.getsize(zip_filename)} bytes)")
