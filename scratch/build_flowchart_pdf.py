# -*- coding: utf-8 -*-
"""
BuildCon ERP - Comprehensive Role-Based Workflow Flowcharts Generator
Generates publication-grade flow_chart.html and compiles it to flow_chart.pdf via Chrome Headless.
Maps enterprise connected communication across all 22 roles and 13 pages.
"""

import os
import subprocess
import sys

OUTPUT_HTML_PATH = r"C:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\public\flow_chart.html"
OUTPUT_PDF_PATH = r"C:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\public\flow_chart.pdf"
SECONDARY_PDF_PATH = r"C:\Users\DELL\Documents\erp_construction_project\buildcon-erp\public\flow_chart.pdf"

html_content = """<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>BuildCon ERP - Enterprise Role-Based Workflow Flowcharts</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap');
        
        @page {
            size: A4;
            margin: 0;
        }
        
        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            padding: 0;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            color: #1e293b;
            background-color: #f8fafc;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        }

        .page {
            position: relative;
            width: 210mm;
            height: 297mm;
            background: #ffffff;
            page-break-after: always;
            page-break-inside: avoid;
            overflow: hidden;
        }

        /* Top Header Corner styling */
        .page-header-decor {
            position: absolute;
            top: 0;
            right: 0;
            width: 140mm;
            height: 13mm;
            background: #0f172a;
            clip-path: polygon(8% 0, 100% 0, 100% 100%, 0% 100%);
            display: flex;
            align-items: center;
            justify-content: flex-end;
            padding-right: 15mm;
            z-index: 10;
        }

        .page-header-decor-text {
            color: #f8fafc;
            font-size: 9.5px;
            font-weight: 700;
            letter-spacing: 1.2px;
            text-transform: uppercase;
        }

        /* Bottom Footer Corner styling */
        .page-footer-decor-red {
            position: absolute;
            bottom: 0;
            left: 0;
            width: 110mm;
            height: 10mm;
            background: #ef4444;
            clip-path: polygon(0 0, 92% 0, 100% 100%, 0 100%);
            z-index: 10;
        }

        .page-footer-decor-black {
            position: absolute;
            bottom: 0;
            right: 0;
            width: 85mm;
            height: 8mm;
            background: #0f172a;
            clip-path: polygon(12% 0, 100% 0, 100% 100%, 0 100%);
            z-index: 10;
        }

        /* Outer Frame Border */
        .border-container {
            position: absolute;
            top: 13mm;
            left: 13mm;
            right: 13mm;
            bottom: 13mm;
            border: 1px solid #cbd5e1;
            padding: 7mm 9mm;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
        }

        /* Branding Logo */
        .logo-area {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            margin-bottom: 3.5mm;
            border-bottom: 2px solid #ef4444;
            padding-bottom: 1.5mm;
        }

        .logo-main {
            font-family: 'Playfair Display', serif;
            font-size: 19px;
            font-weight: 700;
            letter-spacing: 1.2px;
            color: #0f172a;
            line-height: 1.1;
        }

        .logo-main span {
            color: #ef4444;
        }

        .logo-sub {
            font-size: 8.5px;
            font-weight: 700;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.8px;
        }

        /* Cover Page Styling */
        .cover-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100%;
            text-align: center;
            padding: 8mm;
        }

        .cover-badge {
            background: #fee2e2;
            color: #b91c1c;
            border: 1px solid #fca5a5;
            padding: 1.5mm 4mm;
            border-radius: 20px;
            font-size: 9px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 1.5px;
            margin-bottom: 6mm;
        }

        .cover-title {
            font-family: 'Playfair Display', serif;
            font-size: 34px;
            font-weight: 700;
            color: #0f172a;
            margin: 0 0 3mm 0;
            line-height: 1.15;
        }

        .cover-subtitle {
            font-size: 13px;
            color: #ef4444;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 2px;
            margin: 0 0 4mm 0;
        }

        .cover-divider {
            width: 45mm;
            height: 3px;
            background: #ef4444;
            margin: 2mm auto 7mm;
        }

        .cover-desc {
            font-size: 11px;
            line-height: 1.65;
            color: #475569;
            max-width: 145mm;
            margin: 0 auto 8mm;
        }

        .cover-banner {
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
            border: 1px solid #334155;
            border-radius: 8px;
            padding: 4mm 6mm;
            color: #ffffff;
            width: 100%;
            max-width: 155mm;
            margin-bottom: 8mm;
            text-align: left;
        }

        .cover-banner-title {
            font-size: 11px;
            font-weight: 800;
            color: #f59e0b;
            text-transform: uppercase;
            letter-spacing: 0.8px;
            margin-bottom: 1.5mm;
            display: flex;
            align-items: center;
            gap: 2mm;
        }

        .cover-banner-text {
            font-size: 9.5px;
            color: #cbd5e1;
            line-height: 1.5;
            margin: 0;
        }

        .cover-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 4.5mm;
            width: 100%;
            margin-bottom: 8mm;
        }

        .cover-grid-card {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 6px;
            padding: 3.5mm;
            text-align: center;
        }

        .cover-grid-card h3 {
            font-size: 10px;
            font-weight: 800;
            text-transform: uppercase;
            margin: 0 0 1.5mm 0;
        }

        .cover-grid-card.growth h3 { color: #d97706; }
        .cover-grid-card.premium h3 { color: #059669; }
        .cover-grid-card.enterprise h3 { color: #7c3aed; }

        .cover-grid-card p {
            font-size: 8.8px;
            line-height: 1.45;
            color: #64748b;
            margin: 0;
        }

        .cover-footer {
            margin-top: auto;
            border-top: 1px solid #cbd5e1;
            padding-top: 4mm;
            width: 100%;
            font-size: 9px;
            color: #64748b;
            display: flex;
            justify-content: space-between;
        }

        /* Page Layout & Split Panels */
        .page-title-sec {
            margin-bottom: 3.5mm;
        }

        .page-title-sec h1 {
            font-size: 16px;
            font-weight: 800;
            color: #0f172a;
            margin: 0;
            text-transform: uppercase;
            letter-spacing: 0.3px;
        }

        .page-title-sec p {
            font-size: 9.5px;
            color: #64748b;
            margin: 0.8mm 0 0 0;
        }

        .role-section {
            border: 1px solid #e2e8f0;
            border-radius: 7px;
            padding: 3.5mm 4.5mm;
            margin-bottom: 4mm;
            background: #ffffff;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
        }

        .role-section:last-child {
            margin-bottom: 0;
        }

        .role-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1.5px solid #f1f5f9;
            padding-bottom: 1.8mm;
            margin-bottom: 2.5mm;
        }

        .role-name {
            font-size: 13px;
            font-weight: 800;
            color: #0f172a;
            margin: 0;
            display: flex;
            align-items: center;
            gap: 2mm;
        }

        .role-route {
            font-family: 'JetBrains Mono', monospace;
            font-size: 8px;
            background: #f1f5f9;
            color: #475569;
            padding: 0.5mm 1.5mm;
            border-radius: 3px;
            border: 1px solid #e2e8f0;
        }

        .tier-badge {
            font-size: 8px;
            font-weight: 800;
            text-transform: uppercase;
            padding: 0.6mm 2mm;
            border-radius: 3px;
            letter-spacing: 0.4px;
        }

        .tier-badge.growth { background: #fef3c7; color: #b45309; border: 1px solid #fde68a; }
        .tier-badge.premium { background: #d1fae5; color: #065f46; border: 1px solid #a7f3d0; }
        .tier-badge.enterprise { background: #ede9fe; color: #5b21b6; border: 1px solid #ddd6fe; }

        .role-body {
            display: grid;
            grid-template-columns: 1.05fr 0.95fr;
            gap: 4mm;
            flex-grow: 1;
        }

        .role-info {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }

        .role-desc {
            font-size: 9.2px;
            line-height: 1.4;
            color: #475569;
            margin: 0 0 2mm 0;
            text-align: justify;
        }

        .comm-box {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-left: 2.5px solid #3b82f6;
            border-radius: 4px;
            padding: 1.8mm 2.2mm;
            margin-bottom: 2mm;
            font-size: 8.5px;
            line-height: 1.35;
        }

        .comm-box-title {
            font-size: 8px;
            font-weight: 800;
            text-transform: uppercase;
            color: #1e40af;
            letter-spacing: 0.4px;
            margin-bottom: 0.8mm;
        }

        .role-list {
            margin: 0 0 2mm 0;
            padding-left: 3.8mm;
        }

        .role-list li {
            font-size: 8.8px;
            line-height: 1.38;
            color: #334155;
            margin-bottom: 0.8mm;
        }

        .list-title {
            font-size: 8.5px;
            font-weight: 800;
            text-transform: uppercase;
            color: #0f172a;
            margin: 0 0 0.8mm 0;
            letter-spacing: 0.3px;
        }

        /* Flowchart styling */
        .flowchart-container {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 6px;
            padding: 2.5mm 3mm;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            align-items: center;
        }

        .flow-step {
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        .flow-role-tag {
            font-size: 7.2px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.4px;
            padding: 0.4mm 1.6mm;
            border-radius: 3px;
            margin-bottom: 0.6mm;
            display: inline-block;
        }

        .flow-role-tag.upstream {
            background: #ede9fe;
            color: #6d28d9;
            border: 1px solid #ddd6fe;
        }

        .flow-role-tag.action {
            background: #fee2e2;
            color: #b91c1c;
            border: 1px solid #fecaca;
        }

        .flow-role-tag.downstream {
            background: #e0f2fe;
            color: #0369a1;
            border: 1px solid #bae6fd;
        }

        .flow-role-tag.sync {
            background: #dcfce7;
            color: #15803d;
            border: 1px solid #bbf7d0;
        }

        .flow-node {
            width: 100%;
            background: #1e293b;
            color: #ffffff;
            border-radius: 4px;
            padding: 1.6mm 2mm;
            text-align: center;
            font-size: 8.5px;
            font-weight: 600;
            line-height: 1.25;
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
            border-left: 3px solid #ef4444;
        }

        .flow-node.highlight {
            background: #ef4444;
            border-left: 3px solid #0f172a;
            color: #ffffff;
            font-weight: 700;
        }

        .flow-node.subnode {
            background: #0f172a;
            border-left: 3px solid #3b82f6;
            color: #e2e8f0;
        }

        .flow-arrow {
            display: flex;
            align-items: center;
            justify-content: center;
            height: 3.8mm;
            margin: 0.3mm 0;
            gap: 1.5mm;
        }

        .flow-arrow svg {
            overflow: visible;
        }

        .flow-arrow-label {
            font-size: 6.8px;
            font-weight: 700;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.3px;
        }

        /* Master Architecture Map Styling (Page 2) */
        .master-flow-container {
            background: #f8fafc;
            border: 1px solid #cbd5e1;
            border-radius: 7px;
            padding: 3.5mm;
            margin-top: 3mm;
            display: flex;
            flex-direction: column;
            gap: 2.2mm;
        }

        .master-tier-block {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 5px;
            padding: 2.5mm 3.5mm;
        }

        .master-tier-header {
            font-size: 8.5px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.6px;
            margin-bottom: 1.5mm;
            display: flex;
            justify-content: space-between;
        }

        .master-tier-header.ent { color: #6d28d9; border-bottom: 1.5px solid #ede9fe; padding-bottom: 0.8mm; }
        .master-tier-header.prem { color: #047857; border-bottom: 1.5px solid #d1fae5; padding-bottom: 0.8mm; }
        .master-tier-header.growth { color: #b45309; border-bottom: 1.5px solid #fef3c7; padding-bottom: 0.8mm; }

        .master-nodes-row {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 2mm;
        }

        .master-node-card {
            background: #f1f5f9;
            border: 1px solid #cbd5e1;
            border-radius: 4px;
            padding: 1.5mm;
            text-align: center;
        }

        .master-node-title {
            font-size: 8px;
            font-weight: 800;
            color: #0f172a;
        }

        .master-node-desc {
            font-size: 7px;
            color: #475569;
            line-height: 1.25;
            margin-top: 0.5mm;
        }

        .master-arrow-down {
            text-align: center;
            font-size: 8px;
            font-weight: 800;
            color: #ef4444;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 1mm;
        }

        .footer-line {
            margin-top: auto;
            border-top: 1px solid #e2e8f0;
            padding-top: 2.2mm;
            display: flex;
            justify-content: space-between;
            font-size: 8px;
            color: #64748b;
        }

        .footer-line b {
            color: #0f172a;
        }
    </style>
</head>
<body>

    <!-- ================= PAGE 1: COVER PAGE ================= -->
    <div class="page">
        <div class="page-header-decor">
            <span class="page-header-decor-text">Zenelait InfoTech • Enterprise ERP Architecture</span>
        </div>
        <div class="border-container">
            <div class="cover-content">
                <div class="cover-badge">Enterprise Edition • ISO 9001 / IS 456 Compliant</div>
                
                <div style="font-family: 'Playfair Display', serif; font-size: 24px; font-weight: 700; color: #0f172a;">
                    ZENELAIT <span>INFOTECH</span>
                </div>
                <div style="width: 25mm; height: 1.5px; background: #ef4444; margin: 2mm 0 4mm;"></div>
                
                <h1 class="cover-title">BUILDCON ERP</h1>
                <p class="cover-subtitle">Enterprise Connected Role Workflows & Architecture</p>
                <div class="cover-divider"></div>
                
                <p class="cover-desc">
                    Comprehensive operational blueprint mapping inter-role communication, dynamic data exchange, and transaction lifecycles across all 22 roles in the BuildCon ERP ecosystem. From executive capital authorization (₹58.1 Cr Portfolio) to field telemetry (15 Daily Site Reports, 179 photos, M35 concrete tests).
                </p>
                
                <div class="cover-banner">
                    <div class="cover-banner-title">
                        <span>⚡</span> Core Enterprise Communication Architecture
                    </div>
                    <p class="cover-banner-text">
                        <b>Chairman & MD</b> approve project budgets (₹58.1 Cr) ➔ <b>Project Director</b> initializes portfolio records (`POST /api/projects`) ➔ <b>Project Manager</b> sets Gantt milestones & assigns tasks in the Command Center ➔ Dispatches to <b>Site Supervisors, Quantity Surveyors, Procurement, Senior Engineers & Finance</b> ➔ Real-time telemetry (DSR photos, cube tests, material deliveries) loops back to executive dashboards in real time with MySQL persistence.
                    </p>
                </div>

                <div class="cover-grid">
                    <div class="cover-grid-card growth">
                        <h3>Growth Tier</h3>
                        <p>Field execution & site logistics: Project Manager, Construction Manager, Senior Site Engineer, Subcontractor, Labour & Site Supervisor.</p>
                    </div>
                    <div class="cover-grid-card premium">
                        <h3>Premium Tier</h3>
                        <p>Back-office financial controls & supply chain: Finance & Accounts Lead, Quantity Surveyor (QS), Procurement Manager & HR Manager.</p>
                    </div>
                    <div class="cover-grid-card enterprise">
                        <h3>Enterprise Tier</h3>
                        <p>Executive governance & business expansion: Chairman, MD, Project Director, Business Director, Finance Director, Sales & Marketing.</p>
                    </div>
                </div>

                <div class="cover-footer">
                    <span>BuildCon ERP v4.2 • Enterprise Operations Manual</span>
                    <span>Client Org: BuildWell Constructions Ltd (Org #1)</span>
                    <span>Published: 30 November 2026</span>
                </div>
            </div>
        </div>
        <div class="page-footer-decor-red"></div>
        <div class="page-footer-decor-black"></div>
    </div>

    <!-- ================= PAGE 2: TABLE OF CONTENTS & MASTER ARCHITECTURE ================= -->
    <div class="page">
        <div class="page-header-decor">
            <span class="page-header-decor-text">Master Communication Architecture</span>
        </div>
        <div class="border-container">
            <div class="logo-area">
                <div class="logo-main">BUILDCON <span>ERP</span></div>
                <div class="logo-sub">Enterprise Communication Architecture</div>
            </div>
            
            <div class="page-title-sec">
                <h1>Inter-Role Communication Flow & Distribution</h1>
                <p>High-level mapping of how strategic capital commitments cascade into physical site operations and loop back.</p>
            </div>

            <!-- Master Lifecycle Diagram -->
            <div class="master-flow-container">
                <!-- Tier 1: Executive Governance -->
                <div class="master-tier-block">
                    <div class="master-tier-header ent">
                        <span>1. Executive Strategy & Capital Authorization (Enterprise Tier)</span>
                        <span>Chairman • Managing Director • Business Director</span>
                    </div>
                    <div class="master-nodes-row">
                        <div class="master-node-card">
                            <div class="master-node-title">Chairman</div>
                            <div class="master-node-desc">Approves ₹58.1 Cr Capex, signs off project mandates & reviews schedule alerts.</div>
                        </div>
                        <div class="master-node-card">
                            <div class="master-node-title">Managing Director</div>
                            <div class="master-node-desc">Sets corporate milestones, authorizes contractor limits & tracks AI risk hotspots.</div>
                        </div>
                        <div class="master-node-card">
                            <div class="master-node-title">Business Director</div>
                            <div class="master-node-desc">Wins developer tenders & submits commercial bids to Board for execution.</div>
                        </div>
                        <div class="master-node-card" style="background: #ede9fe; border-color: #c4b5fd;">
                            <div class="master-node-title" style="color: #6d28d9;">Project Director</div>
                            <div class="master-node-desc"><b>Key Bridge:</b> Initializes projects (`POST /api/projects`) & assigns to PM.</div>
                        </div>
                    </div>
                </div>

                <div class="master-arrow-down">
                    ▼ Mandate Dispatched: Project Director assigns Projects & Budget Allocations to Project Manager ▼
                </div>

                <!-- Tier 2: Project Management & Back-Office Controls -->
                <div class="master-tier-block">
                    <div class="master-tier-header prem">
                        <span>2. Tactical Command & Back-Office Controls (Premium Tier)</span>
                        <span>Project Manager • Quantity Surveyor • Procurement • Finance</span>
                    </div>
                    <div class="master-nodes-row">
                        <div class="master-node-card" style="background: #fef3c7; border-color: #fde68a;">
                            <div class="master-node-title" style="color: #b45309;">Project Manager</div>
                            <div class="master-node-desc"><b>Command Center:</b> Assigns tasks to QS, Procurement, Senior Eng & Finance.</div>
                        </div>
                        <div class="master-node-card">
                            <div class="master-node-title">Quantity Surveyor</div>
                            <div class="master-node-desc">Measures earthwork, compiles BOQs & certifies subcontractor measurement books.</div>
                        </div>
                        <div class="master-node-card">
                            <div class="master-node-title">Procurement Manager</div>
                            <div class="master-node-desc">Authorizes 42 MT TMT Steel purchase requisitions & negotiates vendor contracts.</div>
                        </div>
                        <div class="master-node-card">
                            <div class="master-node-title">Finance & Accounts</div>
                            <div class="master-node-desc">Reconciles claims (#SC-104), processes payments & tracks budget burn (56%).</div>
                        </div>
                    </div>
                </div>

                <div class="master-arrow-down">
                    ▼ Execution Orders: PM Command Center directs Site Engineers & Field Operations ▼
                </div>

                <!-- Tier 3: Field Execution & Telemetry -->
                <div class="master-tier-block">
                    <div class="master-tier-header growth">
                        <span>3. Site Execution & Real-Time Telemetry (Growth Tier)</span>
                        <span>Construction Manager • Site Supervisor • Senior Engineer • Subcontractor</span>
                    </div>
                    <div class="master-nodes-row">
                        <div class="master-node-card">
                            <div class="master-node-title">Construction Manager</div>
                            <div class="master-node-desc">Audits 15 Daily Site Reports (DSR), 179 photos, heavy plant & equipment runtimes.</div>
                        </div>
                        <div class="master-node-card">
                            <div class="master-node-title">Site Supervisor</div>
                            <div class="master-node-desc">Uploads zone photos (`POST /daily-site-reports/submit`) & logs 105 workers.</div>
                        </div>
                        <div class="master-node-card">
                            <div class="master-node-title">Senior Site Engineer</div>
                            <div class="master-node-desc">Inspects CAD drawings, slump tests (120mm) & logs M35 cube breaks (38.4 MPa).</div>
                        </div>
                        <div class="master-node-card">
                            <div class="master-node-title">Subcontractors</div>
                            <div class="master-node-desc">Executes structural RCC, MEP & tiling; submits payment claims to QS/Finance.</div>
                        </div>
                    </div>
                </div>

                <div class="master-arrow-down" style="color: #10b981;">
                    ▲ Feedback Loop: Telemetry & Progress (62%) stream back to Executive Summary & AI Risk Engine ▲
                </div>
            </div>

            <!-- Page Index Table -->
            <div style="margin-top: 3.5mm;">
                <table style="width: 100%; border-collapse: collapse; font-size: 8.5px;">
                    <thead>
                        <tr style="border-bottom: 1.5px solid #cbd5e1; color: #475569; text-align: left;">
                            <th style="padding-bottom: 1mm;">Tier</th>
                            <th style="padding-bottom: 1mm;">Covered Roles</th>
                            <th style="padding-bottom: 1mm; text-align: right;">Manual Page</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom: 1px solid #f1f5f9;"><td><b>Growth</b></td><td>Project Manager, Construction Manager</td><td style="text-align: right; font-weight: 700;">Page 3</td></tr>
                        <tr style="border-bottom: 1px solid #f1f5f9;"><td><b>Growth</b></td><td>Senior Site Engineer, Subcontractor Portal</td><td style="text-align: right; font-weight: 700;">Page 4</td></tr>
                        <tr style="border-bottom: 1px solid #f1f5f9;"><td><b>Growth</b></td><td>Labour / Workforce Operations, Site Management (Supervisor)</td><td style="text-align: right; font-weight: 700;">Page 5</td></tr>
                        <tr style="border-bottom: 1px solid #f1f5f9;"><td><b>Premium</b></td><td>Finance & Accounts Lead, Quantity Surveyor (QS)</td><td style="text-align: right; font-weight: 700;">Page 6</td></tr>
                        <tr style="border-bottom: 1px solid #f1f5f9;"><td><b>Premium</b></td><td>Procurement Manager, HR Manager</td><td style="text-align: right; font-weight: 700;">Page 7</td></tr>
                        <tr style="border-bottom: 1px solid #f1f5f9;"><td><b>Enterprise</b></td><td>Chairman, Managing Director (MD)</td><td style="text-align: right; font-weight: 700;">Page 8</td></tr>
                        <tr style="border-bottom: 1px solid #f1f5f9;"><td><b>Enterprise</b></td><td>Project Director, Business Director</td><td style="text-align: right; font-weight: 700;">Page 9</td></tr>
                        <tr style="border-bottom: 1px solid #f1f5f9;"><td><b>Enterprise</b></td><td>Finance Director, Workforce Manager (Corporate)</td><td style="text-align: right; font-weight: 700;">Page 10</td></tr>
                        <tr style="border-bottom: 1px solid #f1f5f9;"><td><b>Enterprise</b></td><td>Sales Executive, Marketing Manager</td><td style="text-align: right; font-weight: 700;">Page 11</td></tr>
                        <tr style="border-bottom: 1px solid #f1f5f9;"><td><b>Enterprise</b></td><td>Digital Marketing Team Lead (TL), Digital Marketing Executive</td><td style="text-align: right; font-weight: 700;">Page 12</td></tr>
                        <tr><td><b>Enterprise</b></td><td>Super Admin Portal, AI Construction Assistant & Risk Engine</td><td style="text-align: right; font-weight: 700;">Page 13</td></tr>
                    </tbody>
                </table>
            </div>

            <div class="footer-line">
                <span>BuildCon ERP Reference Manual</span>
                <span>Page 2 of 13</span>
            </div>
        </div>
        <div class="page-footer-decor-red"></div>
        <div class="page-footer-decor-black"></div>
    </div>

    <!-- ================= PAGE 3: GROWTH TIER - PM & CM ================= -->
    <div class="page">
        <div class="page-header-decor">
            <span class="page-header-decor-text">Growth Tier • Operations Command</span>
        </div>
        <div class="border-container">
            <div class="logo-area">
                <div class="logo-main">BUILDCON <span>ERP</span></div>
                <div class="logo-sub">Field & Tactical Portals</div>
            </div>
            
            <div class="page-title-sec">
                <h1>Growth Plan Roles — Project Command & Site Coordination</h1>
                <p>Milestone scheduling, task delegation, material requisitioning, and daily site report verification.</p>
            </div>

            <!-- Role 1: Project Manager -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Project Manager (PM)
                        <span class="role-route">/project-manager</span>
                    </h2>
                    <span class="tier-badge growth">Growth Tier</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Controls project schedules and timelines via dynamic Gantt engines, coordinates material requisitions, manages the Command Center task ledger, and monitors budget burn MTD.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives Project Allocation & ₹58.1 Cr Budget Cap from <b>Project Director</b>.<br>
                            <b>Downstream:</b> Dispatches Command Tasks to <b>Site Supervisor, QS, Procurement, Senior Eng, Finance</b>.<br>
                            <b>Feedback:</b> Streams 62% progress & budget burn MTD to <b>Chairman & MD</b>.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Executive Summary cards: Project Value (₹58.1 Cr), Progress (62%), Budget Used (56%), Margin (18%), Approvals (0), Delay Risk (Low).</li>
                                <li>Project Budget Burn MTD Area Chart (Months 1–4) & Subcontractor ratings.</li>
                                <li>Command Tasks Ledger & real-time notification dispatch acknowledgments.</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Assign Task Form</b>: Dispatches tasks to specific roles (`POST /api/project-manager/tasks/create`).</li>
                                <li><b>Status Toggle & Proceed All</b>: Advances task lifecycle to `Completed`.</li>
                                <li><b>Progress Claims</b>: Reconciles subcontractor claims with Finance.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Project Director</span>
                            <div class="flow-node">Receive Assigned Project & ₹58.1 Cr Budget Cap</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Configure Schedule</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: PM Command Center</span>
                            <div class="flow-node highlight">Assign Tasks to QS, Procurement, Senior Eng & Finance</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Dispatch Work</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Site Operations & Subcontractors</span>
                            <div class="flow-node">Direct Physical Concrete Casting & Steel Erection</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Loop Telemetry</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Executive Summary & Chairman Portal</span>
                            <div class="flow-node subnode">Stream 62% Progress & Budget Burn MTD Data</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Role 2: Construction Manager -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Construction Manager (CM)
                        <span class="role-route">/construction-manager</span>
                    </h2>
                    <span class="tier-badge growth">Growth Tier</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Manages physical execution on active sites, audits Daily Site Reports (DSR), tracks heavy machinery fuel & runtimes, and inspects concrete test breaks.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives milestone targets & machinery requests from <b>Project Manager</b>.<br>
                            <b>Downstream:</b> Validates DSR submissions & photos from <b>Site Supervisors</b>.<br>
                            <b>Feedback:</b> Flags delay hotspots (Phoenix 82% Risk) to <b>PM & Chairman</b>.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Daily Site Reports (DSR) ledger: 15 Submitted, 3 Pending, 1 Overdue, 179 Photos.</li>
                                <li>Live telemetry across 18 active sites: workers on site (105), weather, and progress.</li>
                                <li>Concrete cube compression break logs (M35 Grade: 38.4 MPa certified).</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>DSR Review & Approval</b>: Approves field reports (`POST /daily-site-reports/{id}/status`).</li>
                                <li><b>Plant & Machinery Allocations</b>: Coordinates tower cranes & concrete pump fleets.</li>
                                <li><b>Delay Mitigation Workflows</b>: Triggers material expediting & resource recovery.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Site Supervisor</span>
                            <div class="flow-node">Receive Daily Site Reports & Photos (POST /daily-site-reports/submit)</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Audit Evidence</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Construction Manager</span>
                            <div class="flow-node highlight">Inspect Photo Dossier, Workforce Count (105) & Progress Variance</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Approve DSR</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Quality & Operations Archive</span>
                            <div class="flow-node">Approve & Archive DSR as Official Construction Record</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Alert Feed</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: PM & Chairman Delay Dashboard</span>
                            <div class="flow-node subnode">Update Schedule Risk Status: Phoenix (82%), IT Park (65%)</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="footer-line">
                <span>BuildCon ERP Reference Manual</span>
                <span>Page 3 of 13</span>
            </div>
        </div>
        <div class="page-footer-decor-red"></div>
        <div class="page-footer-decor-black"></div>
    </div>

    <!-- ================= PAGE 4: GROWTH TIER - SSE & SUBCONTRACTOR ================= -->
    <div class="page">
        <div class="page-header-decor">
            <span class="page-header-decor-text">Growth Tier • Engineering & Trades</span>
        </div>
        <div class="border-container">
            <div class="logo-area">
                <div class="logo-main">BUILDCON <span>ERP</span></div>
                <div class="logo-sub">Engineering & Contractor Workflows</div>
            </div>
            
            <div class="page-title-sec">
                <h1>Growth Plan Roles — Quality Engineering & Trade Delivery</h1>
                <p>Blueprint release, structural verification, concrete compression testing, and progress billing claims.</p>
            </div>

            <!-- Role 3: Senior Site Engineer -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Senior Site Engineer (SSE)
                        <span class="role-route">/senior-site-engineer</span>
                    </h2>
                    <span class="tier-badge growth">Growth Tier</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Enforces structural integrity and engineering standards (IS 456). Inspects rebar distribution density, releases CAD drawings, and breaks concrete test cubes.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives milestone directives from <b>PM</b> and drawing revisions from <b>Drawing Office</b>.<br>
                            <b>Downstream:</b> Issues concrete curing & rebar approvals to <b>Subcontractors</b>.<br>
                            <b>Feedback:</b> Submits cube test pass certificates (38.4 MPa) to <b>PM Command Center</b>.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>2D/3D CAD Drawing revisions, BIM models, and clash inspection logs.</li>
                                <li>Concrete batching slips, pour schedules, and 7/28-day break registers.</li>
                                <li>PM Command Center quality assignments: "Review QC concrete cube tests".</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Drawing Release Form</b>: Marks architectural blueprints approved for site use.</li>
                                <li><b>Cube Compression Form</b>: Records 28-day break tests (M35 Grade: 38.4 MPa).</li>
                                <li><b>Non-Conformity Reports (NCR)</b>: Flags rebar deviations or scaffolding tilts.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Drawing Office & PM</span>
                            <div class="flow-node">Receive Architectural CAD Drawings & Concrete Pour Targets</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Physical Inspection</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Senior Site Engineer</span>
                            <div class="flow-node highlight">Perform Slump Test (120mm) & Rebar Spacing Quality Check</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Log Strength</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Construction Manager & QA/QC</span>
                            <div class="flow-node">Submit 28-Day Concrete Cube Compression Results (38.4 MPa)</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Clear Milestone</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Project Manager Command Center</span>
                            <div class="flow-node subnode">Mark QC Review Task "Completed" in MySQL Tasks Ledger</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Role 4: Subcontractor Portal -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Subcontractor Portal
                        <span class="role-route">/subcontractor</span>
                    </h2>
                    <span class="tier-badge growth">Growth Tier</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Dedicated portal for specialized trades (Concrete, MEP, Interiors). Tracks contract milestone completion, logs workforce deployed, and submits billing claims.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives trade contracts & drawings from <b>PM & Procurement</b>.<br>
                            <b>Downstream:</b> Submits Progress Claims (Claim #SC-104) to <b>QS & Finance</b>.<br>
                            <b>Feedback:</b> Receives interim payment certificates & retention balance updates.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Awarded contract scopes: Concrete (100%), MEP Voltech (92%), Interiors (88%).</li>
                                <li>Safety checklists, approved blueprints, and material delivery vouchers.</li>
                                <li>Claim payment disbursement statuses (Submitted, Under Review, Paid).</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Progress Claim Form</b>: Submits milestone invoice with measurement proofs.</li>
                                <li><b>Daily Headcount Log</b>: Records trade crew counts (masons, electricians).</li>
                                <li><b>Material Consumption Request</b>: Requests cement/steel drawdowns from yard.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Project Manager</span>
                            <div class="flow-node">Receive Trade Work Order (Raft Foundation, MEP, Interiors)</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Execute Works</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Subcontractor Lead</span>
                            <div class="flow-node highlight">Execute Work, Log Daily Manpower & Complete Milestone Target</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Submit Claim</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Quantity Surveyor & Finance</span>
                            <div class="flow-node">Submit Progress Billing Claim #SC-104 with Measurement Book</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Reconcile & Pay</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: PM Dashboard Progress Rating</span>
                            <div class="flow-node subnode">Update Trade Progress: Concrete 100%, MEP 92%, Interiors 88%</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="footer-line">
                <span>BuildCon ERP Reference Manual</span>
                <span>Page 4 of 13</span>
            </div>
        </div>
        <div class="page-footer-decor-red"></div>
        <div class="page-footer-decor-black"></div>
    </div>

    <!-- ================= PAGE 5: GROWTH TIER - LABOUR & SITE MANAGEMENT ================= -->
    <div class="page">
        <div class="page-header-decor">
            <span class="page-header-decor-text">Growth Tier • Field Ground Realities</span>
        </div>
        <div class="border-container">
            <div class="logo-area">
                <div class="logo-main">BUILDCON <span>ERP</span></div>
                <div class="logo-sub">Site Superintending & Labor Roster</div>
            </div>
            
            <div class="page-title-sec">
                <h1>Growth Plan Roles — Field Supervision & Manpower Operations</h1>
                <p>Computer vision photo uploads, biometric attendance verification, and safety hazard tracking.</p>
            </div>

            <!-- Role 5: Site Management / Site Supervisor -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Site Supervisor (Site Management)
                        <span class="role-route">/site-management</span>
                    </h2>
                    <span class="tier-badge growth">Growth Tier</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Front-line field lead on active construction zones. Uploads zone snapshots, triggers computer vision layout analysis, verifies biometric labor sync, and files Daily Site Reports.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives shift goals from <b>PM & Construction Manager</b>.<br>
                            <b>Downstream:</b> Posts live DSR & zone photo evidence to <b>Construction Manager</b>.<br>
                            <b>Feedback:</b> Flags weather & safety anomalies directly to <b>Chairman</b>.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Site zone activity targets, active workforce count (105 workers), and equipment.</li>
                                <li>AI Computer vision segmentation reports (expected vs actual progress variance).</li>
                                <li>Safety checklists, incident logs, and weather forecasts (Sunny 38°C).</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Upload Site Photo & DSR</b>: Posts photo & field notes (`POST /daily-site-reports/submit`).</li>
                                <li><b>AI Vision Trigger</b>: Runs OpenCV/FastAPI progress estimation on rebar/slabs.</li>
                                <li><b>Incident / Hazard Notice</b>: Dispatches safety alerts to Safety Officer.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Project Manager Shift Schedule</span>
                            <div class="flow-node">Receive Daily Shift Target (Column C-14 Concrete Pour)</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Capture Field Photo</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Site Supervisor</span>
                            <div class="flow-node highlight">Upload Site Photo & Run AI Vision Progress Verification</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Auto-Submit DSR</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Construction Manager (DSR Module)</span>
                            <div class="flow-node">Submit DSR with 105 Workers, Weather & Photo Telemetry</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Incident Feed</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Chairman & MD Alert Center</span>
                            <div class="flow-node subnode">Broadcast Real-Time Safety & Weather Advisories</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Role 6: Labour / Workforce Operations -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Labour & Workforce Operations
                        <span class="role-route">/workforce-manager</span>
                    </h2>
                    <span class="tier-badge growth">Growth Tier</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Manages field labour deployment, tracks worker attendance rosters across sites, balances skilled vs unskilled headcounts, and reconciles daily muster rolls.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives labor quota requests from <b>Site Supervisors & PM</b>.<br>
                            <b>Downstream:</b> Deploys crews (504 skilled / 504 unskilled) to <b>Site Yards</b>.<br>
                            <b>Feedback:</b> Submits verified biometric attendance muster to <b>Finance</b> for payroll.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Total workers on-site (1008 deployed across 18 construction sites).</li>
                                <li>Skilled vs unskilled split (504 Masons/Barbenders / 504 Helpers).</li>
                                <li>Biometric check-in attendance logs, overtime sheets, and safety badges.</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Deploy Labour Gang</b>: Allocates workforce teams to specific sites/towers.</li>
                                <li><b>Resource Request Queue</b>: Submits extra allocation requests (REQ-106).</li>
                                <li><b>Muster Roll Certification</b>: Certifies daily attendance for weekly wages.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Site Supervisor</span>
                            <div class="flow-node">Receive Extra Manpower Request (10x Masonry Workers)</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Verify Availability</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Workforce Lead</span>
                            <div class="flow-node highlight">Mobilize Reserve Labor Gang & Assign Biometric Shift Badges</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Dispatch Crew</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Site Yard & In-Charge</span>
                            <div class="flow-node">Deploy Labor Crew to Active Zone (Skyline Residences)</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Wage Disbursal</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Finance & Payroll Ledger</span>
                            <div class="flow-node subnode">Transmit Certified Muster Roll for Biometric Wage Release</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="footer-line">
                <span>BuildCon ERP Reference Manual</span>
                <span>Page 5 of 13</span>
            </div>
        </div>
        <div class="page-footer-decor-red"></div>
        <div class="page-footer-decor-black"></div>
    </div>

    <!-- ================= PAGE 6: PREMIUM TIER - FINANCE & QS ================= -->
    <div class="page">
        <div class="page-header-decor">
            <span class="page-header-decor-text">Premium Tier • Commercial & Valuation</span>
        </div>
        <div class="border-container">
            <div class="logo-area">
                <div class="logo-main">BUILDCON <span>ERP</span></div>
                <div class="logo-sub">Fiscal Controls & BOQ Estimation</div>
            </div>
            
            <div class="page-title-sec">
                <h1>Premium Plan Roles — Financial Accounting & Quantity Surveying</h1>
                <p>Cashflow disbursement, measurement book certification, subcontractor claims, and cost code accounting.</p>
            </div>

            <!-- Role 7: Finance & Accounts Lead -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Finance & Accounts Lead
                        <span class="role-route">/finance-accounts</span>
                    </h2>
                    <span class="tier-badge premium">Premium Tier</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Manages accounts payable/receivable, reconciles subcontractor billing claims, tracks budget burn against project milestones, and ensures GST/TDS tax compliance.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives certified measurement books from <b>QS</b> and claims from <b>PM</b>.<br>
                            <b>Downstream:</b> Disburses payments to <b>Subcontractors & Material Vendors</b>.<br>
                            <b>Feedback:</b> Feeds MTD Spend & Cashflow data to <b>PM & Finance Director</b>.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Subcontractor interim claims (Claim #SC-104 Reconciled & Released).</li>
                                <li>Material invoices from procurement (Steel, Cement, Sand, Aggregates).</li>
                                <li>Monthly budget limit variance: Safe (+4.2% buffer on ₹58.1 Cr portfolio).</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Release Payment Voucher</b>: Disburses approved payment certificates.</li>
                                <li><b>Tax Compliance Form</b>: Files monthly GST ITC and TDS declarations.</li>
                                <li><b>PM Command Reconciliation</b>: Clears billing claim tasks in PM portal.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: PM Command Center & QS</span>
                            <div class="flow-node">Receive Certified Subcontractor Claim #SC-104</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Audit Voucher</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Finance Lead</span>
                            <div class="flow-node highlight">Reconcile Invoices with Measurement Book & 5% Retention Balance</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Disburse Funds</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Subcontractor & Bank Portal</span>
                            <div class="flow-node">Execute Electronic Payment & Issue Payment Advice Voucher</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Update Ledger</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Project Manager & Finance Director</span>
                            <div class="flow-node subnode">Update Budget Used (56%) & Cashflow Burn MTD Chart</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Role 8: Quantity Surveyor (QS) -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Quantity Surveyor (QS)
                        <span class="role-route">/quantity-surveyor</span>
                    </h2>
                    <span class="tier-badge premium">Premium Tier</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Takes off quantities from CAD drawings, compiles Bill of Quantities (BOQ), performs rate analysis, cross-checks physical site measurements, and prevents cost overrun.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives architectural blueprints from <b>Senior Site Engineer</b>.<br>
                            <b>Downstream:</b> Hands off Material Takeoffs to <b>Procurement</b> & Measurement Books to <b>Finance</b>.<br>
                            <b>Feedback:</b> Acknowledges PM task: "Verify earthwork measurements".
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Bill of Quantities (BOQ) line items for civil, structural, MEP, and finishes.</li>
                                <li>Physical earthwork excavation cross-sections and foundation levels.</li>
                                <li>Material consumption rates (actual vs planned standard allowances).</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>BOQ Builder Form</b>: Computes required material units for tender and execution.</li>
                                <li><b>Measurement Certification</b>: Verifies completed subcontractor segments.</li>
                                <li><b>Cost Variation Notice</b>: Flags cost code variations exceeding 5% threshold.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: PM Command Center</span>
                            <div class="flow-node">Receive Task: "Verify Earthwork Measurements" (BOQ Item 2.4)</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Measure Site</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Quantity Surveyor</span>
                            <div class="flow-node highlight">Cross-Check Foundation Pit Levels & Calculate Net Excavation Volume</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Submit Schedule</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Procurement Manager</span>
                            <div class="flow-node">Issue Material Takeoff Schedule for Cement, Sand & TMT Steel</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Sign-off Task</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: PM Tasks Ledger & Finance Book</span>
                            <div class="flow-node subnode">Mark Measurement Verified in PM Portal & Forward to Finance</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="footer-line">
                <span>BuildCon ERP Reference Manual</span>
                <span>Page 6 of 13</span>
            </div>
        </div>
        <div class="page-footer-decor-red"></div>
        <div class="page-footer-decor-black"></div>
    </div>

    <!-- ================= PAGE 7: PREMIUM TIER - PROCUREMENT & HR ================= -->
    <div class="page">
        <div class="page-header-decor">
            <span class="page-header-decor-text">Premium Tier • Supply Chain & Human Capital</span>
        </div>
        <div class="border-container">
            <div class="logo-area">
                <div class="logo-main">BUILDCON <span>ERP</span></div>
                <div class="logo-sub">Material Logistics & Personnel</div>
            </div>
            
            <div class="page-title-sec">
                <h1>Premium Plan Roles — Procurement Logistics & HR Operations</h1>
                <p>Material vendor purchase orders, inventory buffer management, staff onboarding, and payroll.</p>
            </div>

            <!-- Role 9: Procurement Manager -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Procurement Manager
                        <span class="role-route">/procurement-manager</span>
                    </h2>
                    <span class="tier-badge premium">Premium Tier</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Maintains supply chain continuity. Negotiates with raw material suppliers, issues Purchase Orders (PO), manages rolling warehouse stocks, and tracks delivery schedules.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives requisitions from <b>PM</b> ("Approve steel purchase requisition: 42 MT") & BOQ from <b>QS</b>.<br>
                            <b>Downstream:</b> Issues Purchase Orders to <b>Steel & Cement Suppliers</b>.<br>
                            <b>Feedback:</b> Sends delivery vouchers to <b>Finance</b> & updates yard stock for <b>CM</b>.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Material stock balances: Cement (1,250 Bags), TMT Steel (145 Tons), Sand (380 Loads).</li>
                                <li>Vendor quote comparisons (Tata Tiscon, JSW Steel, Ultratech Cement).</li>
                                <li>Requisition queues from active project sites across Chennai and Coimbatore.</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Purchase Order Form</b>: Generates official POs with delivery dates and terms.</li>
                                <li><b>Vendor Evaluation</b>: Audits supplier lead times and pricing stability.</li>
                                <li><b>Requisition Authorization</b>: Approves PM Command Center steel requests.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Project Manager Command Center</span>
                            <div class="flow-node">Receive Requisition: 42 MT Fe550D TMT Rebar Authorized</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Float RFQ</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Procurement Lead</span>
                            <div class="flow-node highlight">Evaluate Vendor Pricing & Issue Purchase Order (PO-ST-8821)</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Delivery to Yard</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Material Yard Store & Site Lead</span>
                            <div class="flow-node">Deliver 42 MT Steel to Yard B with Quality Mill Test Certificate</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Invoice & Close</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Finance Accounts & PM Portal</span>
                            <div class="flow-node subnode">Forward Invoice to Finance & Mark PM Steel Task Completed</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Role 10: HR Manager -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        HR Manager
                        <span class="role-route">/hr-manager</span>
                    </h2>
                    <span class="tier-badge premium">Premium Tier</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Oversees corporate personnel, site staff onboarding, performance evaluations, compliance certifications, and leave application approvals across all branches.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives staffing requisitions from <b>Project Directors & Site Heads</b>.<br>
                            <b>Downstream:</b> Issues employee badge credentials (`EMP-ENG-101`) to <b>Staff</b>.<br>
                            <b>Feedback:</b> Submits certified monthly payroll calculations to <b>Finance & Accounts</b>.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Corporate employee roster: 72 active site engineers, 60 supervisors.</li>
                                <li>Employee leave requests (Medical, Annual, Casual) with approval actions.</li>
                                <li>Mandatory safety induction certifications and compliance records.</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Onboarding Form</b>: Creates employee accounts with roles and departmental codes.</li>
                                <li><b>Leave Approval</b>: Reviews and authorizes leave requests.</li>
                                <li><b>Payroll Summary</b>: Syncs monthly net salary disbursements with Finance.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Project Director & PM</span>
                            <div class="flow-node">Receive Requisition for 2x Senior Site Engineers</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Recruit & Onboard</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: HR Manager</span>
                            <div class="flow-node highlight">Onboard Candidates, Verify Safety Inductions & Issue Badges</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Assign to Portal</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: PM Command Center & Site Team</span>
                            <div class="flow-node">Deploy Engineers into PM Assignee Dropdown (EMP-ENG-104)</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Sync Payroll</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Finance Accounts Ledger</span>
                            <div class="flow-node subnode">Transmit Updated Salary Schedule to Finance for Disbursal</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="footer-line">
                <span>BuildCon ERP Reference Manual</span>
                <span>Page 7 of 13</span>
            </div>
        </div>
        <div class="page-footer-decor-red"></div>
        <div class="page-footer-decor-black"></div>
    </div>

    <!-- ================= PAGE 8: ENTERPRISE TIER - CHAIRMAN & MD ================= -->
    <div class="page">
        <div class="page-header-decor">
            <span class="page-header-decor-text">Enterprise Tier • Boardroom Governance</span>
        </div>
        <div class="border-container">
            <div class="logo-area">
                <div class="logo-main">BUILDCON <span>ERP</span></div>
                <div class="logo-sub">C-Suite Executive Dashboards</div>
            </div>
            
            <div class="page-title-sec">
                <h1>Enterprise Plan Roles — Corporate Governance & Executive Oversight</h1>
                <p>Portfolio capital allocation, strategic risk monitoring, board approvals, and cross-site profitability.</p>
            </div>

            <!-- Role 11: Chairman -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Chairman
                        <span class="role-route">/chairman</span>
                    </h2>
                    <span class="tier-badge enterprise">Enterprise Tier Only</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Highest executive authority. Approves multi-crore capital deployments (₹58.1 Cr Portfolio), releases project initializations, and reviews real-time predictive risk hotspots.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives Tender Bids & Valuations from <b>Business Director</b>.<br>
                            <b>Downstream:</b> Issues Project Mandate & Capex Authorization to <b>Project Director & MD</b>.<br>
                            <b>Feedback:</b> Monitored by live delay alerts (Phoenix 82%, IT Park 65%) from <b>Site & CM</b>.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Total Corporate Portfolio Value: ₹58.1 Cr across 18 Active Construction Sites.</li>
                                <li>Executive P&L summary, 18% projected net EBITDA profit margin (₹10.46 Cr).</li>
                                <li>Urgent Site Delay Alerts: 3 Projects at risk with direct intervention action buttons.</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Project Capex Approval</b>: Formally approves and unlocks capital allocations.</li>
                                <li><b>Strategic Interventions</b>: Issues executive recovery directives to Project Director.</li>
                                <li><b>Notice Acknowledgments</b>: Clears reviewed site alerts across the group.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Board of Directors & Business Director</span>
                            <div class="flow-node">Review ₹58.1 Cr Portfolio Tender Opportunity & Feasibility</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Approve Capex</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Chairman Portal</span>
                            <div class="flow-node highlight">Formally Approve Project Mandate & Release ₹58.1 Cr Budget Cap</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Authorize Director</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Project Director</span>
                            <div class="flow-node">Issue Corporate Directive to Initialize Projects (`POST /api/projects`)</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Live Monitoring</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Real-Time Executive Overview</span>
                            <div class="flow-node subnode">Track Live Physical Progress (62%) & Budget Burn (56%)</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Role 12: Managing Director (MD) -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Managing Director (MD)
                        <span class="role-route">/md</span>
                    </h2>
                    <span class="tier-badge enterprise">Enterprise Tier Only</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Operational leader of the enterprise. Enforces operational excellence across departments, approves major change orders, and reviews predictive schedule analytics.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives corporate mandate from <b>Chairman</b>.<br>
                            <b>Downstream:</b> Directs <b>Project Director, Finance Director & PM</b> on execution caps.<br>
                            <b>Feedback:</b> Reviews AI risk predictions and initiates inter-departmental interventions.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Multi-site executive KPIs: On-time vs delayed sites (14 on track, 3 delayed, 1 critical).</li>
                                <li>BuildWell AI Predictive Schedule Risk Model across Chennai and Coimbatore.</li>
                                <li>Corporate liquid reserves, uncommitted buffers, and milestone billing approvals.</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Change Order Sign-off</b>: Authorizes structural design change orders.</li>
                                <li><b>Budget Variance Overrides</b>: Approves additional contingency draws.</li>
                                <li><b>Operational Directives</b>: Dispatches recovery mandates to Project Director.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Chairman</span>
                            <div class="flow-node">Receive Approved Strategic Portfolio Mandate (₹58.1 Cr)</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Audit Milestones</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: MD Operations Portal</span>
                            <div class="flow-node highlight">Audit Operational Performance & AI Schedule Risk Bottlenecks</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Direct Execution</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Project Director & Finance Director</span>
                            <div class="flow-node">Authorize Contract Releases & Enforce 18% EBITDA Margin</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Resolve Delays</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Delay Recovery Protocols</span>
                            <div class="flow-node subnode">Expedite Material Deliveries & Fast-Track Client Approvals</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="footer-line">
                <span>BuildCon ERP Reference Manual</span>
                <span>Page 8 of 13</span>
            </div>
        </div>
        <div class="page-footer-decor-red"></div>
        <div class="page-footer-decor-black"></div>
    </div>

    <!-- ================= PAGE 9: ENTERPRISE TIER - PROJECT DIR & BUSINESS DIR ================= -->
    <div class="page">
        <div class="page-header-decor">
            <span class="page-header-decor-text">Enterprise Tier • Strategic Operations</span>
        </div>
        <div class="border-container">
            <div class="logo-area">
                <div class="logo-main">BUILDCON <span>ERP</span></div>
                <div class="logo-sub">Director Mappings & Project Portfolio</div>
            </div>
            
            <div class="page-title-sec">
                <h1>Enterprise Plan Roles — Project Direction & Business Growth</h1>
                <p>Project initialization, budget allocation to PMs, public tender bidding, and commercial contracting.</p>
            </div>

            <!-- Role 13: Project Director -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Project Director
                        <span class="role-route">/project-director</span>
                    </h2>
                    <span class="tier-badge enterprise">Enterprise Tier Only</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Directs corporate construction programs. Initializes project records in MySQL, sets baseline budgets, defines Gantt dependency milestones, and formally assigns projects to Project Managers.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives Project Authorization from <b>Chairman & MD</b>.<br>
                            <b>Downstream:</b> <b>Initializes & Assigns Projects</b> to <b>Project Manager (PM)</b>.<br>
                            <b>Feedback:</b> Tracks cross-project cost variances and reports compliance to Board.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>18 Active Construction Sites: Budgets, start/end dates, and planned completion.</li>
                                <li>Cross-site cost tracking charts: Original budget vs actual MTD expenditures.</li>
                                <li>Timeline variance logs tracking schedule critical path float (+4 days buffer).</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Project Initializer Form</b>: Submits new projects to MySQL (`POST /api/projects`).</li>
                                <li><b>Assign Project to PM</b>: Sets the lead PM responsible for execution.</li>
                                <li><b>Budget Allocator</b>: Establishes project budget caps (e.g. Skyline ₹14.5 Cr).</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Chairman & Board Authorization</span>
                            <div class="flow-node">Receive Approved Mandate to Launch New Construction Sites</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Initialize in DB</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Project Director</span>
                            <div class="flow-node highlight">Submit Project Initializer Form (POST /api/projects)</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Assign to Lead</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Project Manager (PM)</span>
                            <div class="flow-node">Formally Assign Project Scope, Budget Cap & Baseline Milestones</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Portfolio Audit</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Chairman & Executive Summary</span>
                            <div class="flow-node subnode">Update Group Portfolio Metrics: ₹58.1 Cr Value Across Sites</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Role 14: Business Director -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Business Director
                        <span class="role-route">/business-director</span>
                    </h2>
                    <span class="tier-badge enterprise">Enterprise Tier Only</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Drives commercial revenue. Audits public infrastructure tenders, formulates competitive pricing models, executes developer partnership agreements, and directs the sales pipeline.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Identifies market bids & developer tender opportunities.<br>
                            <b>Downstream:</b> Submits won projects to <b>Chairman & Project Director</b>.<br>
                            <b>Feedback:</b> Feeds commercial revenue pipeline to <b>Finance Director & MD</b>.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Tenders register: Public & private infrastructure bids in evaluation.</li>
                                <li>CRM developer engagement accounts and customer satisfaction metrics.</li>
                                <li>Projected commercial contract values vs actual milestone bookings.</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Tender Initializer Form</b>: Registers competitive bid parameters.</li>
                                <li><b>Client Developer Registry</b>: Onboards major enterprise client accounts.</li>
                                <li><b>Sales Revenue Forecast</b>: Submits quarterly revenue projections.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Developer Client / Public RFQ</span>
                            <div class="flow-node">Identify Infrastructure Tender Opportunity & Commercial Specs</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Formulate Bid</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Business Director</span>
                            <div class="flow-node highlight">Submit Tender Initializer Form with Commercial Margin Analysis</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Win Tender</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Chairman & Project Director</span>
                            <div class="flow-node">Submit Signed Contract for Corporate Approval & Project Initialization</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Pipeline Sync</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Sales Executive & Marketing Portals</span>
                            <div class="flow-node subnode">Broadcast Commercial Target & Uncap Unit Sales Booking Quotas</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="footer-line">
                <span>BuildCon ERP Reference Manual</span>
                <span>Page 9 of 13</span>
            </div>
        </div>
        <div class="page-footer-decor-red"></div>
        <div class="page-footer-decor-black"></div>
    </div>

    <!-- ================= PAGE 10: ENTERPRISE TIER - FINANCE DIR & WORKFORCE MGR ================= -->
    <div class="page">
        <div class="page-header-decor">
            <span class="page-header-decor-text">Enterprise Tier • Corporate Resource Management</span>
        </div>
        <div class="border-container">
            <div class="logo-area">
                <div class="logo-main">BUILDCON <span>ERP</span></div>
                <div class="logo-sub">Capital Allocation & Macro Labor</div>
            </div>
            
            <div class="page-title-sec">
                <h1>Enterprise Plan Roles — Corporate Finance & Enterprise Workforce</h1>
                <p>Corporate financial treasury, credit lines, capital expenditure audits, and macro labor mobilization.</p>
            </div>

            <!-- Role 15: Finance Director -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Finance Director
                        <span class="role-route">/finance-director</span>
                    </h2>
                    <span class="tier-badge enterprise">Enterprise Tier Only</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Manages corporate financial strategy, banking lines, debt financing, enterprise tax optimization, and oversees EBITDA margin compliance (18% target).</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives MTD spend & ledger reconciliations from <b>Finance Lead</b>.<br>
                            <b>Downstream:</b> Authorizes Capex drawdowns with <b>Chairman & MD</b>.<br>
                            <b>Feedback:</b> Enforces 18% EBITDA margin across all project portfolios.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Consolidated portfolio P&L: ₹58.1 Cr Contract Value vs ₹47.64 Cr Est. Cost.</li>
                                <li>Liquid treasury balances, working capital lines, and debt service cover ratios.</li>
                                <li>Value engineering cost reduction logs: ₹1.25 Cr achieved to date.</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Capital Allocation Form</b>: Releases treasury draws for project phases.</li>
                                <li><b>Corporate Budget Cap Update</b>: Adjusts departmental spending thresholds.</li>
                                <li><b>Audit Sign-off</b>: Certifies quarterly corporate financial statements.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Finance & Accounts Lead</span>
                            <div class="flow-node">Receive Consolidated MTD Cashflow Spend & Invoices</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Corporate Audit</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Finance Director</span>
                            <div class="flow-node highlight">Audit Working Capital Ratios & Protect 18% Net EBITDA Margin</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Release Treasury</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Chairman & Project Director</span>
                            <div class="flow-node">Authorize Rolling Capex Liquidity for Next Construction Phase</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Fiscal Sync</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Executive Dashboard Budget Used</span>
                            <div class="flow-node subnode">Update Group Budget Used (56%) & Cash Reserve Status</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Role 16: Workforce Manager (Corporate) -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Workforce Manager (Corporate)
                        <span class="role-route">/workforce-manager</span>
                    </h2>
                    <span class="tier-badge enterprise">Enterprise Tier Only</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Strategic workforce planner. Orchestrates macro labor logistics, coordinates labor subcontracts across regional zones, and monitors productivity indices.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives macro labor projections from <b>Project Director & PM</b>.<br>
                            <b>Downstream:</b> Directs regional labor contractors & mobilizes gangs.<br>
                            <b>Feedback:</b> Feeds labor productivity indices (78%) to <b>Construction Manager</b>.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Overall Labor Productivity Index: 78% (Concrete Works: 92%, MEP: 61%).</li>
                                <li>Macro labor distribution across Chennai, Coimbatore, and Madurai hubs.</li>
                                <li>Labor shortage risk hotspots: Lakeview Villas 45% risk warning.</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Regional Allocation Form</b>: Shifts worker reserves between active cities.</li>
                                <li><b>Labor Contractor Agreement</b>: Negotiates collective trade crew contracts.</li>
                                <li><b>Productivity Optimization Form</b>: Sets trade output benchmark targets.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Project Director Master Plan</span>
                            <div class="flow-node">Receive Multi-Site Manpower Demand Schedule (1,140 Staff)</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Mobilize Regional Hubs</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Corporate Workforce Lead</span>
                            <div class="flow-node highlight">Contract Regional Labor Gangs & Optimize Skilled / Unskilled Ratios</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Deploy to Field</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Construction Manager & Site Supervisors</span>
                            <div class="flow-node">Deploy 1008 Active Workers across 18 Active Construction Sites</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Productivity Feedback</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: CM Productivity Dashboard</span>
                            <div class="flow-node subnode">Stream Output Indices: Concrete (92%) & Resolve MEP Bottlenecks</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="footer-line">
                <span>BuildCon ERP Reference Manual</span>
                <span>Page 10 of 13</span>
            </div>
        </div>
        <div class="page-footer-decor-red"></div>
        <div class="page-footer-decor-black"></div>
    </div>

    <!-- ================= PAGE 11: ENTERPRISE TIER - SALES & MARKETING ================= -->
    <div class="page">
        <div class="page-header-decor">
            <span class="page-header-decor-text">Enterprise Tier • Commercial Revenue</span>
        </div>
        <div class="border-container">
            <div class="logo-area">
                <div class="logo-main">BUILDCON <span>ERP</span></div>
                <div class="logo-sub">Customer Acquisition & Proposals</div>
            </div>
            
            <div class="page-title-sec">
                <h1>Enterprise Plan Roles — Sales Execution & Marketing Management</h1>
                <p>Lead qualification, buyer proposal generation, multi-channel ad campaigns, and booking velocity.</p>
            </div>

            <!-- Role 17: Sales Executive -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Sales Executive
                        <span class="role-route">/sales-executive</span>
                    </h2>
                    <span class="tier-badge enterprise">Enterprise Tier Only</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Manages CRM pipelines, qualifies inbound property leads, schedules customer follow-ups, and drafts commercial project proposals based on QS BOQ pricing limits.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives qualified buyer leads from <b>Marketing Manager</b> & pricing from <b>QS</b>.<br>
                            <b>Downstream:</b> Submits signed booking proposals to <b>Business Director</b>.<br>
                            <b>Feedback:</b> Notifies <b>Finance</b> of advance booking token payments.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Inbound lead pipelines (Qualification ➔ Site Visit ➔ Proposal ➔ Won).</li>
                                <li>Bill of Quantities (BOQ) base unit prices and floor rise surcharges.</li>
                                <li>Monthly sales quota metrics, conversion rates, and booking commissions.</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Lead Creator Form</b>: Registers customer contact profiles and requirements.</li>
                                <li><b>Proposal Builder</b>: Generates formal commercial purchase agreements.</li>
                                <li><b>Site Visit Log</b>: Records prospect site inspections and feedback.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Marketing Campaigns</span>
                            <div class="flow-node">Receive Inbound Buyer Inquiry from Property Campaign</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Qualify & Schedule</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Sales Executive</span>
                            <div class="flow-node highlight">Schedule Site Walkthrough & Draft Commercial Purchase Agreement</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Confirm Booking</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Business Director & Finance</span>
                            <div class="flow-node">Submit Signed Sales Contract & Deposit Advance Booking Token</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Client Access</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Client Portal Provisioning</span>
                            <div class="flow-node subnode">Grant Buyer Real-Time Unit Construction Monitoring Credentials</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Role 18: Marketing Manager -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Marketing Manager
                        <span class="role-route">/marketing-manager</span>
                    </h2>
                    <span class="tier-badge enterprise">Enterprise Tier Only</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Oversees campaign budget limits, evaluates advertising acquisition costs, audits lead qualities across Google/Meta channels, and manages corporate brand assets.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives revenue goals from <b>Business Director</b>.<br>
                            <b>Downstream:</b> Directs <b>Digital Marketing TL & Executive</b> on ad spend.<br>
                            <b>Feedback:</b> Feeds qualified inbound leads directly to <b>Sales Executives</b>.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Campaign metrics: Villa Campaign (₹80k spend, 4250 clicks, 29.6% conversion).</li>
                                <li>Channel distribution: Google Ads (29.6%), Facebook (29.1%), Referrals (13.3%).</li>
                                <li>Website health index: SSL Valid, 0 broken links, Page speed 1.4s, SEO 92/100.</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Campaign Budget Form</b>: Allocates monthly digital advertising spend caps.</li>
                                <li><b>Creative Approval</b>: Approves promotional videos, reels, and brochures.</li>
                                <li><b>Lead Routing Rule</b>: Configures auto-assignment of leads to Sales Executives.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Business Director</span>
                            <div class="flow-node">Receive Project Sales Target: Sell 40 Units in Skyline Residences</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Formulate Campaign</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Marketing Manager</span>
                            <div class="flow-node highlight">Allocate ₹1.5L Multi-Channel Campaign & Approve Video Creative</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Execute Ads</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Digital Marketing Team Lead</span>
                            <div class="flow-node">Deploy Google Ads & Meta PPC Campaigns with High-Intent Targeting</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Route Inquiries</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Sales Executive CRM Pipeline</span>
                            <div class="flow-node subnode">Instantly Disptach Captured Inquiries to Active Sales Roster</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="footer-line">
                <span>BuildCon ERP Reference Manual</span>
                <span>Page 11 of 13</span>
            </div>
        </div>
        <div class="page-footer-decor-red"></div>
        <div class="page-footer-decor-black"></div>
    </div>

    <!-- ================= PAGE 12: ENTERPRISE TIER - MARKETING TL & EXEC ================= -->
    <div class="page">
        <div class="page-header-decor">
            <span class="page-header-decor-text">Enterprise Tier • Digital Media Operations</span>
        </div>
        <div class="border-container">
            <div class="logo-area">
                <div class="logo-main">BUILDCON <span>ERP</span></div>
                <div class="logo-sub">Digital Content & Lead Gen</div>
            </div>
            
            <div class="page-title-sec">
                <h1>Enterprise Plan Roles — Digital Marketing Leadership & Campaign Execution</h1>
                <p>Social media distribution, SEO optimization, PPC keyword bidding, and conversion rate optimization.</p>
            </div>

            <!-- Role 19: Digital Marketing Team Lead (TL) -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Digital Marketing Team Lead (TL)
                        <span class="role-route">/digital-marketing-tl</span>
                    </h2>
                    <span class="tier-badge enterprise">Enterprise Tier Only</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Directs digital execution, assigns weekly lead generation quotas to executives, optimizes conversion funnels, and audits technical site health.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives campaign budgets from <b>Marketing Manager</b>.<br>
                            <b>Downstream:</b> Directs ad copies & social schedules to <b>Digital Exec</b>.<br>
                            <b>Feedback:</b> Reports CTR, CAC, and lead volume back to <b>Marketing Manager</b>.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Campaign CTR benchmarks, ad creative performance, and lead bounce rates.</li>
                                <li>Team task assignments (copywriting, video editing, SEO optimization).</li>
                                <li>Channel conversion efficiency: Google Ads (29.6%) vs Social (29.1%).</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Task Allocator Form</b>: Assigns weekly digital content deliverables.</li>
                                <li><b>A/B Testing Directive</b>: Sets split tests on property landing pages.</li>
                                <li><b>Performance Review</b>: Validates digital executive campaign outputs.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Marketing Manager</span>
                            <div class="flow-node">Receive Campaign Goals & Monthly Ad Budget Allocation</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Breakdown Tasks</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Digital Team Lead</span>
                            <div class="flow-node highlight">Formulate Content Calendar & Assign Ad Set Tasks to Executive</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Deploy Execution</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Digital Marketing Executive</span>
                            <div class="flow-node">Direct PPC Keyword Bidding & Social Media Carousel Publishing</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Audit Output</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Marketing Manager Analytics</span>
                            <div class="flow-node subnode">Submit Verified ROI Report & Channel Efficiency Metrics</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Role 20: Digital Marketing Executive -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Digital Marketing Executive
                        <span class="role-route">/digital-marketing-executive</span>
                    </h2>
                    <span class="tier-badge enterprise">Enterprise Tier Only</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Hands-on technical digital specialist. Executes day-to-day PPC bids, manages search engine optimization (SEO), designs carousels, and monitors web analytics.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives campaign briefs from <b>Digital Team Lead</b>.<br>
                            <b>Downstream:</b> Publishes live ads & pushes captured leads into <b>CRM</b>.<br>
                            <b>Feedback:</b> Feeds real-time visitor engagement into <b>Google Analytics / Meta</b>.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Social media post reach: Construction Timelapse (18K Reach, 1.8K Eng).</li>
                                <li>Content distribution mix: Reels (30%), Blogs (20%), Videos (20%), Posts (15%).</li>
                                <li>AI Content suggestions: "10 tips for modern home construction".</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Publish Post Form</b>: Deploys reels, stories, and progress timelapse videos.</li>
                                <li><b>PPC Bid Modifier</b>: Optimizes Google search ads cost per click (CPC).</li>
                                <li><b>SEO Metadata Form</b>: Updates page titles, schema, and meta tags.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Digital Team Lead</span>
                            <div class="flow-node">Receive Weekly Content Brief & Campaign Target Keywords</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Create & Launch</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Digital Executive</span>
                            <div class="flow-node highlight">Publish Construction Timelapse & Optimize Google PPC Keywords</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Capture Leads</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Public Web & Inbound Landing Pages</span>
                            <div class="flow-node">Drive Traffic to High-Converting Villa & Apartment Landing Pages</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Push to CRM</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Central Lead Ingestion Database</span>
                            <div class="flow-node subnode">Automatically Transmit Prospect Contacts to Sales Pipeline</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="footer-line">
                <span>BuildCon ERP Reference Manual</span>
                <span>Page 12 of 13</span>
            </div>
        </div>
        <div class="page-footer-decor-red"></div>
        <div class="page-footer-decor-black"></div>
    </div>

    <!-- ================= PAGE 13: ENTERPRISE TIER - SUPER ADMIN & AI ================= -->
    <div class="page">
        <div class="page-header-decor">
            <span class="page-header-decor-text">Enterprise Tier • Platform Intelligence</span>
        </div>
        <div class="border-container">
            <div class="logo-area">
                <div class="logo-main">BUILDCON <span>ERP</span></div>
                <div class="logo-sub">Security, Governance & AI Operations</div>
            </div>
            
            <div class="page-title-sec">
                <h1>Enterprise Plan Roles — System Administration & AI Neural Operations</h1>
                <p>Multi-tenant organization management, RBAC access security, and computer vision predictive intelligence.</p>
            </div>

            <!-- Role 21: Super Admin Portal -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        Super Admin Portal
                        <span class="role-route">/super-admin</span>
                    </h2>
                    <span class="tier-badge enterprise">Enterprise Tier Only</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Controls platform infrastructure. Manages multi-tenant enterprise organizations (Org #1 BuildWell), enforces Role-Based Access Control (RBAC), and monitors database audit trails.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Receives corporate provisioning requests from <b>Chairman / IT</b>.<br>
                            <b>Downstream:</b> Provisions secure roles & tokens to <b>All 22 Enterprise Roles</b>.<br>
                            <b>Feedback:</b> Enforces JWT security guards and logs audit transactions.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Registered organization tenants, active user counts, and database storage.</li>
                                <li>System audit logs: User logins, permission updates, and data mutations.</li>
                                <li>API response latency and service health across Spring Boot, Next.js & FastAPI.</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Tenant Registry Form</b>: Provisions new enterprise construction orgs.</li>
                                <li><b>Role Permission Matrix</b>: Assigns accessible routes (Growth, Premium, Enterprise).</li>
                                <li><b>System Security Lockdown</b>: Revokes tokens on credential violations.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Enterprise Boardroom Onboarding</span>
                            <div class="flow-node">Receive New Enterprise Organization Onboarding Request</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Provision Org</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: Super Admin</span>
                            <div class="flow-node highlight">Provision Organization #1 (BuildWell) & Configure MySQL Schema</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Assign RBAC</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: All 22 System Role Accounts</span>
                            <div class="flow-node">Issue Role Credentials & Enforce JWT Auth Endpoint Interceptors</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Security Audit</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Real-Time Audit Logs</span>
                            <div class="flow-node subnode">Log Every Administrative Action into MySQL Audit Trail</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Role 22: AI Construction Assistant & Risk Engine -->
            <div class="role-section">
                <div class="role-header">
                    <h2 class="role-name">
                        AI Construction Assistant & Risk Engine
                        <span class="role-route">/construction-manager/ai</span>
                    </h2>
                    <span class="tier-badge enterprise">Enterprise Tier Only</span>
                </div>
                <div class="role-body">
                    <div class="role-info">
                        <p class="role-desc">Platform intelligence backbone. Ingests DSR photos, Gantt milestones, and material telemetry; computes predictive delay probabilities, and forecasts supply chain stockouts.</p>
                        
                        <div class="comm-box">
                            <div class="comm-box-title">Inter-Role Communication Flow:</div>
                            <b>Upstream:</b> Ingests site photos from <b>Site Supervisors</b> & Gantt from <b>PM</b>.<br>
                            <b>Downstream:</b> Delivers delay alerts & mitigation steps to <b>Chairman & MD</b>.<br>
                            <b>Feedback:</b> Recommends concrete curing wrap adjustments to <b>Site Engineers</b>.
                        </div>

                        <div>
                            <div class="list-title">What They View:</div>
                            <ul class="role-list">
                                <li>Multi-site computer vision segmentation and spatial rebar density grids.</li>
                                <li>Schedule delay predictions: Phoenix Commercial (82%), IT Park (65%).</li>
                                <li>Material demand forecast: OPC 53 Cement (4,500 bags / 30 days), TMT Steel.</li>
                            </ul>
                            <div class="list-title">What They Do/Post:</div>
                            <ul class="role-list">
                                <li><b>Multi-Dimensional Prediction Model</b>: Computes delay days and cost variance.</li>
                                <li><b>Mitigation Workflow Trigger</b>: Dispatches recovery actions to Site Leads.</li>
                                <li><b>Natural Language AI Assistant</b>: Answers operational queries in chat.</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="flowchart-container">
                        <div class="flow-step">
                            <span class="flow-role-tag upstream">FROM: Site Telemetry & DSR Photos</span>
                            <div class="flow-node">Ingest Live Field Photos, Workforce Counts & Milestone Logs</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Neural Processing</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag action">ACTION: AI Predictive Model</span>
                            <div class="flow-node highlight">Execute Computer Vision Segmentation & Critical Path Risk Analysis</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Generate Alert</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag downstream">TO: Chairman, MD & Project Manager</span>
                            <div class="flow-node">Deliver Predictive Delay Hotspots & Actionable Recovery Plans</div>
                        </div>
                        <div class="flow-arrow">
                            <svg width="12" height="12" viewBox="0 0 20 20"><path d="M10 0 v20 M5 15 l5 5 l5-5" fill="none" stroke="#94a3b8" stroke-width="2.5"/></svg>
                            <span class="flow-arrow-label">Continuous Learn</span>
                        </div>
                        <div class="flow-step">
                            <span class="flow-role-tag sync">SYNC: Continuous Telemetry Re-calibration</span>
                            <div class="flow-node subnode">Calibrate Neural Weights based on Actual Daily Progress Gains</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="footer-line">
                <span>BuildCon ERP Reference Manual</span>
                <span>Page 13 of 13</span>
            </div>
        </div>
        <div class="page-footer-decor-red"></div>
        <div class="page-footer-decor-black"></div>
    </div>

</body>
</html>
"""

def main():
    print("[1/3] Writing updated role-communicated flow_chart.html...")
    with open(OUTPUT_HTML_PATH, "w", encoding="utf-8") as f:
        f.write(html_content)
    print(f"HTML successfully written to: {OUTPUT_HTML_PATH}")

    # Compile to PDF using Headless Chrome
    chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
    edge_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
    browser = chrome_path if os.path.exists(chrome_path) else edge_path

    print(f"[2/3] Printing HTML to PDF via {browser}...")
    html_url = "file:///" + OUTPUT_HTML_PATH.replace("\\", "/")
    
    cmd = [
        browser,
        "--headless",
        "--no-sandbox",
        "--disable-gpu",
        "--run-all-compositor-stages-before-draw",
        "--no-pdf-header-footer",
        "--print-to-pdf=" + OUTPUT_PDF_PATH,
        html_url
    ]

    res = subprocess.run(cmd, capture_output=True, text=True)
    if os.path.exists(OUTPUT_PDF_PATH):
        file_size = os.path.getsize(OUTPUT_PDF_PATH)
        print(f"[3/3] Success! flow_chart.pdf generated at: {OUTPUT_PDF_PATH} ({file_size} bytes)")
        if os.path.exists(os.path.dirname(SECONDARY_PDF_PATH)):
            try:
                import shutil
                shutil.copyfile(OUTPUT_PDF_PATH, SECONDARY_PDF_PATH)
                print(f"Copied to secondary path: {SECONDARY_PDF_PATH}")
            except Exception as e:
                print(f"Note on secondary copy: {e}")
    else:
        print(f"Error generating PDF. Stderr: {res.stderr}")
        sys.exit(1)

if __name__ == "__main__":
    main()
