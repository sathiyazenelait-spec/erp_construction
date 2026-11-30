import os
import json
import sys
import shutil
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    """
    Two-pass canvas to dynamically compute and print 'Page X of Y' 
    running footer and running header on all pages except the cover.
    """
    def __init__(self, *args, **kwargs):
        super(NumberedCanvas, self).__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            canvas.Canvas.showPage(self)
        canvas.Canvas.save(self)

    def draw_page_decorations(self, total_pages):
        if self._pageNumber == 1:
            # Skip header/footer on cover page
            return

        self.saveState()
        self.setFont("Helvetica-Bold", 7.5)
        self.setFillColor(colors.HexColor("#0284C7")) # Sky/Cyan blue

        # Running Top Header
        self.drawString(40, 755, "BUILDCON ERP • 3D ARCHITECTURAL MODEL & BLUEPRINT GENERATION PROMPT COMPENDIUM")
        self.setFont("Helvetica", 7.5)
        self.setFillColor(colors.HexColor("#64748B"))
        self.drawRightString(572, 755, "1,500 Complete Engineering Prompts • 15 Categories")

        # Top Header Accent Line
        self.setStrokeColor(colors.HexColor("#CBD5E1"))
        self.setLineWidth(0.5)
        self.line(40, 748, 572, 748)

        # Running Bottom Footer Line
        self.line(40, 45, 572, 45)

        # Bottom Footer Content
        self.setFont("Helvetica", 7.5)
        self.setFillColor(colors.HexColor("#64748B"))
        self.drawString(40, 32, "Confidential • BuildCon AI Architectural Lab • 14-Parameter Architectural Standard")
        page_str = f"Page {self._pageNumber} of {total_pages}"
        self.setFont("Helvetica-Bold", 7.5)
        self.setFillColor(colors.HexColor("#0F172A"))
        self.drawRightString(572, 32, page_str)
        self.restoreState()


def generate_all_prompts_pdf(json_path, output_pdf_paths):
    with open(json_path, "r", encoding="utf-8") as f:
        all_prompts = json.load(f)

    # 15 Complete Categories Metadata
    category_meta = {
        1: ("01. RESIDENTIAL BUILDINGS", "High-Rise Towers, Stepped Terraces, Luxury Enclaves & Waterfront Penthouses", "#0284C7"),
        2: ("02. HOTELS & RESORTS", "Luxury Beach Resorts, Skyline Hotels, Infinity Pool Towers & Eco Retreats", "#0D9488"),
        3: ("03. SCHOOLS & COLLEGES", "STEM Academies, University Campuses, Circular Library Hubs & Polytechnics", "#2563EB"),
        4: ("04. HOSPITALS & CLINICS", "Multi-Specialty Healthcare Centers, Trauma Hubs, Helipad Hospitals & Clinics", "#DC2626"),
        5: ("05. OFFICE & CORPORATE BUILDINGS", "Corporate HQs, Diagrid Towers, Glazed Tech Pavilions & Dual-Wing Atriums", "#4F46E5"),
        6: ("06. VILLAS & LUXURY HOMES", "Cantilevered Modern Villas, Brutalist Estates, Zen Compounds & Hillside Mansions", "#D97706"),
        7: ("07. APARTMENTS & HOUSING COMPLEXES", "High-Density Residential Townships, Duplex Communities & Podiums", "#7C3AED"),
        8: ("08. HOSTELS & STUDENT HOUSING", "Courtyard Student Housing, Rounded Hostels, Sports Court Pods & Co-Living Hubs", "#EA580C"),
        9: ("09. SHOPPING MALLS & COMMERCIAL BUILDINGS", "Grand Atrium Gallerias, Entertainment Arcades, Podium Plazas & Lifestyle Malls", "#059669"),
        10: ("10. INDUSTRIAL & FACTORY BUILDINGS", "PEB Warehouses, Robotic Fabrication Plants, Cleanroom Facilities & Logistics Hubs", "#475569"),
        11: ("11. SPORTS & RECREATION BUILDINGS", "Olympic Aquatic Centers, Football Stadiums, Indoor Arenas & Racquet Clubs", "#0284C7"),
        12: ("12. PUBLIC & GOVERNMENT BUILDINGS", "City Civic Halls, Supreme Courts, Diplomatic Missions & Airport Passenger Terminals", "#1E3A8A"),
        13: ("13. RELIGIOUS & CULTURAL BUILDINGS", "Cathedrals, Grand Mosques, Vedic Temples, Heritage Museums & Opera Halls", "#9A3412"),
        14: ("14. ECO-FRIENDLY & SUSTAINABLE BUILDINGS", "Net-Zero Vertical Forests, Carbon-Neutral Campuses, Earth Biomes & Rammed Earth Hubs", "#16A34A"),
        15: ("15. SPECIAL / FUTURISTIC ARCHITECTURAL CONCEPTS", "Toroid Donut Complexes, Geodesic Biospheres, Airplane Wing Roofs & Diagrid Spires", "#9333EA")
    }

    # Group all 1,500 prompts by Category ID
    categorized_prompts = {}
    for p in all_prompts:
        cid = p.get("categoryId", 1)
        if cid not in categorized_prompts:
            categorized_prompts[cid] = []
        categorized_prompts[cid].append(p)

    total_prompts_count = len(all_prompts)
    print(f"Total prompts loaded for compilation: {total_prompts_count}")

    # Setup styles
    styles = getSampleStyleSheet()

    cover_title_style = ParagraphStyle(
        "CoverTitle",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=24,
        leading=30,
        textColor=colors.HexColor("#0F172A"),
        spaceAfter=10
    )

    cover_subtitle_style = ParagraphStyle(
        "CoverSubtitle",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=12,
        leading=16,
        textColor=colors.HexColor("#0284C7"),
        spaceAfter=18
    )

    cover_body_style = ParagraphStyle(
        "CoverBody",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=9.5,
        leading=14,
        textColor=colors.HexColor("#334155")
    )

    formula_title_style = ParagraphStyle(
        "FormulaTitle",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=10,
        leading=14,
        textColor=colors.HexColor("#0F172A")
    )

    formula_code_style = ParagraphStyle(
        "FormulaCode",
        parent=styles["Normal"],
        fontName="Courier-Bold",
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor("#0369A1")
    )

    toc_cat_title = ParagraphStyle(
        "TOCCatTitle",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=9,
        leading=12,
        textColor=colors.HexColor("#0F172A")
    )

    toc_cat_desc = ParagraphStyle(
        "TOCCatDesc",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=7.5,
        leading=10,
        textColor=colors.HexColor("#64748B")
    )

    section_header_style = ParagraphStyle(
        "SectionHeader",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=14,
        leading=18,
        textColor=colors.HexColor("#FFFFFF")
    )

    section_sub_style = ParagraphStyle(
        "SectionSub",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor("#F1F5F9")
    )

    item_title_style = ParagraphStyle(
        "ItemTitle",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=8.5,
        leading=11,
        textColor=colors.HexColor("#0F172A")
    )

    item_prompt_style = ParagraphStyle(
        "ItemPrompt",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=7.5,
        leading=10.5,
        textColor=colors.HexColor("#334155")
    )

    story = []

    # ================= PAGE 1: COVER PAGE =================
    story.append(Spacer(1, 20))
    story.append(Paragraph("BUILDCON ERP ARCHITECTURAL INTELLIGENCE", ParagraphStyle(
        "CoverEyebrow",
        fontName="Helvetica-Bold",
        fontSize=10,
        leading=14,
        textColor=colors.HexColor("#0284C7"),
        spaceAfter=6
    )))
    story.append(Paragraph("3D Model & Blueprint Generation Master Compendium", cover_title_style))
    story.append(Paragraph("1,500 Full-Length Production-Grade Engineering Prompts across 15 Architectural Categories", cover_subtitle_style))
    story.append(HRFlowable(width="100%", thickness=2, color=colors.HexColor("#0284C7"), spaceAfter=14))

    intro_p1 = (
        "<b>Executive Overview:</b> This official technical standard encapsulates the complete prompt generation "
        "library of BuildCon ERP's 3D AI Blueprint and Spatial Engineering Engine. Built specifically for high-fidelity "
        "photorealistic architectural visualization (Midjourney v6, Stable Diffusion XL, Unreal Engine 5.4, Blender 4.2 "
        "Cycles, and CAD/BIM translation pipelines), each prompt adheres to a rigorous <b>14-parameter structural blueprint</b>."
    )
    story.append(Paragraph(intro_p1, cover_body_style))
    story.append(Spacer(1, 10))

    # Formula Card Box
    formula_text = (
        "<b>[Building Type]</b> + <b>[Floors & Height]</b> + <b>[Architectural Style]</b> + <b>[Facade Materials]</b> + "
        "<b>[Window Architecture]</b> + <b>[Balconies & Projections]</b> + <b>[Roof Engineering]</b> + <b>[Entrance Portal]</b> + "
        "<b>[Surrounding Landscaping]</b> + <b>[Parking & Vehicle Access]</b> + <b>[Lighting & Atmosphere]</b> + <b>[Camera Viewpoint]</b> + "
        "<b>[BIM Level & LOD Standard]</b> + <b>[Photorealistic Render Engine Specs]</b>"
    )
    formula_card = Table([
        [Paragraph("📐 The 14-Parameter Architectural Engineering Prompt Formula", formula_title_style)],
        [Paragraph(formula_text, formula_code_style)]
    ], colWidths=[532])
    formula_card.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#F0F9FF")),
        ('BACKGROUND', (0,1), (-1,1), colors.HexColor("#F8FAFC")),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#BAE6FD")),
        ('LINEBELOW', (0,0), (-1,0), 1, colors.HexColor("#BAE6FD")),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 10),
        ('RIGHTPADDING', (0,0), (-1,-1), 10),
    ]))
    story.append(formula_card)
    story.append(Spacer(1, 14))

    # Metadata & Release Summary Table
    meta_data = [
        [
            Paragraph("<b>Total Engineering Prompts:</b> 1,500", cover_body_style),
            Paragraph("<b>Target Pipeline:</b> BIM LOD 400 / CAD / Cycles", cover_body_style)
        ],
        [
            Paragraph("<b>Categories Represented:</b> 15 Specialized Sectors", cover_body_style),
            Paragraph("<b>Color Grading:</b> Natural Daylight / 8K Cinema", cover_body_style)
        ],
        [
            Paragraph("<b>Distribution:</b> 100 Unique Blueprints / Category", cover_body_style),
            Paragraph("<b>Standard Output:</b> Photorealistic 3D Spatial Geometry", cover_body_style)
        ]
    ]
    meta_table = Table(meta_data, colWidths=[266, 266])
    meta_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#F1F5F9")),
        ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor("#CBD5E1")),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#E2E8F0")),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(meta_table)
    story.append(Spacer(1, 14))

    # Security & Role-Based Access Table
    security_p = (
        "<b>Role-Based Access & Token Verification:</b><br/>"
        "• <b>Public Guest Users (<code>/drawing</code>):</b> Rate-limited to 3 high-resolution 3D blueprint generations per calendar day.<br/>"
        "• <b>Organization Personnel (<code>/drawing/[role]</code>):</b> Unlimited high-throughput generation for authorized Project Managers, Project Directors, Subcontractors, and Admins.<br/>"
        "• <b>Executive Revocation Control:</b> The Chairman possesses real-time one-click token revocation authority to terminate compromised shared links instantly across the global CDN."
    )
    sec_card = Table([[Paragraph(security_p, cover_body_style)]], colWidths=[532])
    sec_card.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#FEF2F2")),
        ('BOX', (0,0), (-1,-1), 0.8, colors.HexColor("#FECACA")),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 10),
        ('RIGHTPADDING', (0,0), (-1,-1), 10),
    ]))
    story.append(sec_card)

    story.append(PageBreak())

    # ================= PAGE 2: TABLE OF CONTENTS (15 CATEGORIES) =================
    story.append(Paragraph("Table of Contents — 15 Architectural Categories", cover_title_style))
    story.append(Paragraph("Complete index of 1,500 architectural prompts categorized by structural typology and engineering complexity.", cover_subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#0284C7"), spaceAfter=10))

    toc_rows = [
        [
            Paragraph("<b>Category # & Name</b>", ParagraphStyle("TH", fontName="Helvetica-Bold", fontSize=8.5, textColor=colors.white)),
            Paragraph("<b>Scope & Typology Highlights</b>", ParagraphStyle("TH2", fontName="Helvetica-Bold", fontSize=8.5, textColor=colors.white)),
            Paragraph("<b>Count</b>", ParagraphStyle("TH3", fontName="Helvetica-Bold", fontSize=8.5, textColor=colors.white, alignment=1))
        ]
    ]

    for cid in range(1, 16):
        cname, cdesc, ccolor = category_meta.get(cid, (f"Category {cid}", "Typologies", "#0284C7"))
        badge = f"<font color='{ccolor}'>●</font> <b>{cname}</b>"
        toc_rows.append([
            Paragraph(badge, toc_cat_title),
            Paragraph(cdesc, toc_cat_desc),
            Paragraph("100 Prompts", ParagraphStyle("TC", fontName="Helvetica-Bold", fontSize=8, textColor=colors.HexColor("#0F172A"), alignment=1))
        ])

    toc_table = Table(toc_rows, colWidths=[160, 300, 72])
    toc_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#0F172A")),
        ('ALIGN', (2,0), (2,-1), 'CENTER'),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('TOPPADDING', (0,0), (-1,-1), 3.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3.5),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#CBD5E1")),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.HexColor("#FFFFFF"), colors.HexColor("#F8FAFC")]),
    ]))
    story.append(toc_table)

    story.append(PageBreak())

    # ================= PROMPTS CATALOGUE (ALL 15 CATEGORIES x 100 PROMPTS) =================
    global_prompt_counter = 0

    for cid in range(1, 16):
        cname, cdesc, ccolor = category_meta.get(cid, (f"Category {cid}", "Engineering Typologies", "#0284C7"))
        cat_prompts = categorized_prompts.get(cid, [])

        # Category Banner Header
        header_text = [
            [Paragraph(f"<b>{cname}</b>", section_header_style)],
            [Paragraph(f"{cdesc} • [Prompts #{global_prompt_counter + 1:04d} – #{global_prompt_counter + len(cat_prompts):04d}]", section_sub_style)]
        ]
        header_table = Table(header_text, colWidths=[532])
        header_table.setStyle(TableStyle([
            ('BACKGROUND', (0,0), (-1,-1), colors.HexColor(ccolor)),
            ('TOPPADDING', (0,0), (-1,-1), 5),
            ('BOTTOMPADDING', (0,0), (-1,-1), 5),
            ('LEFTPADDING', (0,0), (-1,-1), 10),
            ('RIGHTPADDING', (0,0), (-1,-1), 10),
        ]))
        story.append(header_table)
        story.append(Spacer(1, 6))

        for item in cat_prompts:
            global_prompt_counter += 1
            prompt_id_str = f"#{global_prompt_counter:04d}"
            title = item.get("title", f"{item.get('floors')} Floor Building")
            floors = item.get("floors", 5)
            style = item.get("style", "Modern")
            b_type = item.get("buildingType", "Commercial")
            prompt_text = item.get("prompt", "")

            # Single prompt item card
            card_title = (
                f"<b><font color='{ccolor}'>{prompt_id_str}</font> • {title}</b> "
                f"<font color='#64748B'>[{floors} Floors | Style: {style} | Type: {b_type}]</font>"
            )

            prompt_card_data = [
                [Paragraph(card_title, item_title_style)],
                [Paragraph(prompt_text, item_prompt_style)]
            ]

            card_table = Table(prompt_card_data, colWidths=[532])
            card_table.setStyle(TableStyle([
                ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#F8FAFC")),
                ('BACKGROUND', (0,1), (-1,1), colors.HexColor("#FFFFFF")),
                ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor("#E2E8F0")),
                ('LINEBELOW', (0,0), (-1,0), 0.5, colors.HexColor("#E2E8F0")),
                ('TOPPADDING', (0,0), (-1,-1), 2.5),
                ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
                ('LEFTPADDING', (0,0), (-1,-1), 6),
                ('RIGHTPADDING', (0,0), (-1,-1), 6),
            ]))

            story.append(card_table)
            story.append(Spacer(1, 3.5))

        # Add page break between categories (except after the final category)
        if cid < 15:
            story.append(PageBreak())

    print(f"Total prompt cards placed in document story: {global_prompt_counter}")

    # Build the document
    primary_pdf = output_pdf_paths[0]
    os.makedirs(os.path.dirname(primary_pdf), exist_ok=True)
    doc = SimpleDocTemplate(
        primary_pdf,
        pagesize=letter,
        leftMargin=40,
        rightMargin=40,
        topMargin=54,
        bottomMargin=54
    )
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Successfully generated PDF at: {primary_pdf}")
    file_size_mb = os.path.getsize(primary_pdf) / (1024 * 1024)
    print(f"File size: {file_size_mb:.2f} MB")

    # Copy to secondary output paths
    for secondary_pdf in output_pdf_paths[1:]:
        os.makedirs(os.path.dirname(secondary_pdf), exist_ok=True)
        shutil.copyfile(primary_pdf, secondary_pdf)
        print(f"Copied PDF to: {secondary_pdf}")

if __name__ == "__main__":
    json_input = "c:/Users/DELL/Documents/erp_construction_project/erp_construction_project/buildcon-erp/public/data/prompt_library_1500.json"
    
    output_files = [
        "c:/Users/DELL/Documents/erp_construction_project/erp_construction_project/buildcon-erp/public/BuildCon_ERP_3D_Model_Generation_All_Prompts.pdf",
        "c:/Users/DELL/Documents/erp_construction_project/erp_construction_project/buildcon-erp/public/downloads/BuildCon_ERP_3D_Model_Generation_All_Prompts.pdf"
    ]
    generate_all_prompts_pdf(json_input, output_files)
