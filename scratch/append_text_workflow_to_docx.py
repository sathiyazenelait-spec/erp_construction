# -*- coding: utf-8 -*-
"""
Appends the Complete Texted Workflow Specification directly to flowchart_and_demostration_and_source_code.docx
"""

import os
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls

BASE_DIR = r"c:\Users\DELL\Documents\erp_construction_project"
DOCX_PATHS = [
    os.path.join(BASE_DIR, "flowchart_and_demostration_and_source_code.docx"),
    os.path.join(BASE_DIR, "erp_construction_project", "flowchart_and_demostration_and_source_code.docx"),
    os.path.join(BASE_DIR, "erp_construction_project", "buildcon-erp", "public", "flowchart_and_demostration_and_source_code.docx")
]

TEXT_FILE = os.path.join(BASE_DIR, "BuildCon_ERP_Complete_Text_Workflow_Specification.txt")

with open(TEXT_FILE, "r", encoding="utf-8") as f:
    text_content = f.read()

for docx_path in DOCX_PATHS:
    if os.path.exists(docx_path):
        doc = docx.Document(docx_path)
        
        # Add Page Break before Text Workflow Section
        doc.add_page_break()
        
        h_sec = doc.add_heading("Appendix A: Exhaustive Role-Based Text Workflow & Demonstration Runbook", level=1)
        h_sec.paragraph_format.space_before = Pt(16)
        h_sec.paragraph_format.space_after = Pt(8)
        
        lines = text_content.splitlines()
        for line in lines:
            if line.startswith("======="):
                continue
            elif line.startswith("DOMAIN:"):
                h_dom = doc.add_heading(line, level=2)
                h_dom.paragraph_format.space_before = Pt(14)
                h_dom.paragraph_format.space_after = Pt(4)
            elif line.startswith("SUBDOMAIN:"):
                h_sub = doc.add_heading(line, level=3)
                h_sub.paragraph_format.space_before = Pt(10)
                h_sub.paragraph_format.space_after = Pt(2)
            elif line.startswith("CARD "):
                p_c = doc.add_paragraph()
                p_c.paragraph_format.space_before = Pt(6)
                p_c.paragraph_format.space_after = Pt(2)
                r_c = p_c.add_run(line)
                r_c.font.bold = True
                r_c.font.size = Pt(10)
                r_c.font.color.rgb = RGBColor(2, 132, 199)
            elif line.startswith("HOW THE DATA COMES HERE"):
                p_h = doc.add_paragraph()
                p_h.paragraph_format.space_before = Pt(8)
                p_h.paragraph_format.space_after = Pt(2)
                r_h = p_h.add_run(line)
                r_h.font.bold = True
                r_h.font.size = Pt(9.5)
                r_h.font.color.rgb = RGBColor(180, 83, 9) # Amber 700
            elif line.strip().startswith("-") or line.strip().startswith("*"):
                p_li = doc.add_paragraph(line)
                p_li.paragraph_format.space_before = Pt(1)
                p_li.paragraph_format.space_after = Pt(1)
                p_li.paragraph_format.line_spacing = 1.1
                p_li.runs[0].font.size = Pt(9.0)
            elif line.strip():
                p_txt = doc.add_paragraph(line)
                p_txt.paragraph_format.space_before = Pt(2)
                p_txt.paragraph_format.space_after = Pt(2)
                p_txt.paragraph_format.line_spacing = 1.1
                p_txt.runs[0].font.size = Pt(9.0)

        doc.save(docx_path)
        print(f"Updated DOCX saved: {docx_path} ({os.path.getsize(docx_path)} bytes)")

print("All DOCX files successfully updated with Appendix A!")
