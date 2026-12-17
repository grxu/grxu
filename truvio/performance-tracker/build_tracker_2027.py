import sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.formatting.rule import FormulaRule, CellIsRule
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.utils import get_column_letter as CL
from openpyxl.comments import Comment

OUT = sys.argv[1]
FIRST, LAST = 3, 402  # task rows
YEAR = 2027

VIOLET, BLUE, GREEN, GOLD = "400685", "008FC4", "2DB34A", "FFB310"
SILVER, DGRAY = "CFD2D4", "6D757A"
F = "Aptos"
def font(**k):
    d = dict(name=F, size=10); d.update(k); return Font(**d)
H_FILL = PatternFill("solid", fgColor=VIOLET)
AUTO_FILL = PatternFill("solid", fgColor="EDEDED")
INPUT_FILL = PatternFill("solid", fgColor="FFF4D6")
SEC_FILL = PatternFill("solid", fgColor="EFE6F8")
RED = PatternFill("solid", fgColor="F8D0CC")
AMBER = PatternFill("solid", fgColor="FFE7B0")
GRN = PatternFill("solid", fgColor="D3EFD9")
GREY = PatternFill("solid", fgColor="E4E6E7")
thin = Side(style="thin", color=SILVER)
BORDER = Border(left=thin, right=thin, top=thin, bottom=thin)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)
PCT = "0.0%"
DATE = "d mmm yyyy"

wb = Workbook()

# ---------------------------------------------------------------- Lists
L = wb.active; L.title = "Lists"
lists = {
    "Team": ["Marketing Digital", "Field", "Product", "Sales", "CS", "Training", "Leadership"],
    "Asset type": ["Social", "Ad", "Web", "Deck", "Print/Event", "Video/Motion", "Document", "Template"],
    "Size": ["S", "M", "L", "XL"],
    "Priority": ["High", "Normal", "No deadline"],
    "Brief Clarity": ["Clear", "Partial", "Vague"],
    "Yes/No": ["Yes", "No"],
    "Deadline Origin": ["Agreed", "Given"],
    "Rounds": ["0", "1", "2", "3+"],
    "Revision Type": ["None", "Minor", "Major"],
    "Delay Reason": ["External", "Internal", "Scope Change"],
    "Status": ["Done", "WIP", "On Hold", "On Review", "Outsource", "Canceled"],
    "Carried from": ["Q4 2026", "Q1 2027", "Q2 2027", "Q3 2027"],
    "Channel": ["LinkedIn organic", "LinkedIn ads", "Website"],
    "KR3 Status": ["Blocked: awaiting PIC", "In progress", "Live"],
}
REF = {}
for i, (name, vals) in enumerate(lists.items()):
    c = i + 1
    L.cell(1, c, name).font = font(bold=True, color="FFFFFF"); L.cell(1, c).fill = H_FILL
    for j, v in enumerate(vals):
        L.cell(2 + j, c, v).font = font()
    L.column_dimensions[CL(c)].width = 20
    REF[name] = f"Lists!${CL(c)}$2:${CL(c)}${1 + len(vals)}"

# size table
r0 = 20
L.cell(r0, 1, "Size scale").font = font(bold=True, size=12, color=VIOLET)
hdr = ["Size", "Points", "What it looks like", "Rough guide (not a rule)"]
rows = [["S", 1, "Resize, adapt, or small edit to an existing asset", "Under 2h"],
        ["M", 2, "New single asset from a template or brand kit (social post, ad set, one-pager edit)", "Half day to 1 day"],
        ["L", 4, "New concept or multi-asset piece (deck, white paper, website section)", "2 to 3 days"],
        ["XL", 8, "Campaign, event package, motion or video piece", "Over 3 days"]]
for j, h in enumerate(hdr):
    c = L.cell(r0 + 1, 1 + j, h); c.font = font(bold=True, color="FFFFFF"); c.fill = H_FILL
for i, row in enumerate(rows):
    for j, v in enumerate(row):
        c = L.cell(r0 + 2 + i, 1 + j, v); c.font = font(); c.alignment = WRAP; c.border = BORDER
SIZE_TBL = f"Lists!$A${r0+2}:$B${r0+5}"
L.column_dimensions["C"].width = 60
L.cell(r0 + 7, 1, "Edit any list here. Dropdowns follow. Keep the size points in column B.").font = font(italic=True, color=DGRAY)

# ---------------------------------------------------------------- Task logs
COLS = [  # letter, header, width, kind, list/validation
    ("A", "#", 5, "in", None),
    ("B", "Parent #", 8, "in", None),
    ("C", "Brief", 26, "in", None),
    ("D", "Details", 34, "in", None),
    ("E", "PIC", 14, "in", None),
    ("F", "Team", 16, "req", "Team"),
    ("G", "Asset type", 13, "req", "Asset type"),
    ("H", "Size", 7, "req", "Size"),
    ("I", "Points", 7, "auto", None),
    ("J", "Priority", 11, "in", "Priority"),
    ("K", "Brief Clarity", 11, "in", "Brief Clarity"),
    ("L", "From template", 10, "in", "Yes/No"),
    ("M", "Start Date", 12, "date", None),
    ("N", "Original Deadline", 12, "reqdate", None),
    ("O", "Deadline Origin", 11, "req", "Deadline Origin"),
    ("P", "Current Deadline", 12, "date", None),
    ("Q", "Deliver Time", 12, "reqdate", None),
    ("R", "Rounds", 8, "req", "Rounds"),
    ("S", "Revision Type", 11, "req", "Revision Type"),
    ("T", "Delay Reason", 13, "in", "Delay Reason"),
    ("U", "Status", 11, "in", "Status"),
    ("V", "Carried from", 11, "in", "Carried from"),
    ("W", "Exclude (X)", 9, "in", None),
    ("X", "Supporting File(s)", 18, "in", None),
    ("Y", "Deliverable File(s)", 18, "in", None),
    ("Z", "Editable File(s)", 18, "in", None),
    ("AA", "Counted", 9, "auto", None),
    ("AB", "Complete", 9, "auto", None),
    ("AC", "On time", 9, "auto", None),
    ("AD", "Deadline moved", 9, "auto", None),
    ("AE", "Days open", 9, "auto", None),
]
REQ = ["F", "G", "H", "N", "O", "Q", "R", "S"]
QSHEETS = [f"Q{q} {YEAR}" for q in range(1, 5)]
QLABEL = {1: "Jan-Mar", 2: "Apr-Jun", 3: "Jul-Sep", 4: "Oct-Dec"}
TIPS = {
    "B": "Line items under one brief: give the parent's # here. Brief and PIC are still filled on every row.",
    "H": "S=1pt resize/adapt, M=2pt new single asset, L=4pt new concept or multi-asset, XL=8pt campaign/event/video. See Lists.",
    "N": "Set at the brief. Never edit it. On time is measured against this date.",
    "O": "Agreed = you negotiated it. Given = handed to you.",
    "P": "Only if the deadline was renegotiated. Leave blank otherwise.",
    "R": "Feedback rounds before sign-off. 0 = approved as delivered.",
    "S": "Major = structural redesign after first submission. Copy tweaks and PIC content updates = Minor.",
    "T": "Fill only when late.",
    "U": "Metrics count a row only when Status is Done.",
    "V": "Task started in an earlier quarter and moved here. It counts in the quarter it is delivered.",
    "W": "Put X to drop a row from all metrics (reference links, duplicate versions).",
    "AA": "Auto: 1 if Done and not excluded.",
    "AB": "Auto: 1 if every required field is filled on a counted row.",
    "AC": "Auto: 1 if delivered on or before the Original Deadline.",
    "AD": "Auto: 1 if Current Deadline differs from Original.",
    "AE": "Auto: days since Start Date for WIP and On Hold rows.",
}

def rng(sheet, col):
    return f"'{sheet}'!${col}${FIRST}:${col}${LAST}"

for q, sname in enumerate(QSHEETS, 1):
    ws = wb.create_sheet(sname)
    ws.cell(1, 1, f"Q{q} {YEAR} ({QLABEL[q]}) task log").font = font(bold=True, size=13, color=VIOLET)
    ws.cell(1, 6, "Yellow header = required on Done (row cells turn red if blank). Grey = auto, don't edit.").font = font(italic=True, color=DGRAY)
    for col, h, w, kind, lst in COLS:
        c = ws[f"{col}2"]; c.value = h; c.alignment = CENTER; c.border = BORDER
        if kind == "auto":
            c.fill = AUTO_FILL; c.font = font(bold=True, color=DGRAY)
        elif kind in ("req", "reqdate"):
            c.fill = PatternFill("solid", fgColor=GOLD); c.font = font(bold=True)
        else:
            c.fill = H_FILL; c.font = font(bold=True, color="FFFFFF")
        if col in TIPS:
            c.comment = Comment(TIPS[col], "Tracker")
        ws.column_dimensions[col].width = w
        if lst:
            dv = DataValidation(type="list", formula1=REF[lst], allow_blank=True)
            ws.add_data_validation(dv); dv.add(f"{col}{FIRST}:{col}{LAST}")
        if kind in ("date", "reqdate"):
            dv = DataValidation(type="date", operator="greaterThan", formula1="DATE(2020,1,1)", allow_blank=True,
                                error="Enter a date", showErrorMessage=True)
            ws.add_data_validation(dv); dv.add(f"{col}{FIRST}:{col}{LAST}")
            for r in range(FIRST, LAST + 1):
                ws[f"{col}{r}"].number_format = DATE
    ws.row_dimensions[2].height = 32
    for r in range(FIRST, LAST + 1):
        ws[f"I{r}"] = f'=IF(H{r}="","",IFERROR(VLOOKUP(H{r},{SIZE_TBL},2,FALSE),""))'
        ws[f"AA{r}"] = f'=IF(AND(U{r}="Done",W{r}<>"X"),1,0)'
        cond = ",".join(f'{c}{r}<>""' for c in REQ)
        ws[f"AB{r}"] = f'=IF(AA{r}=1,IF(AND({cond}),1,0),"")'
        ws[f"AC{r}"] = f'=IF(AND(AA{r}=1,N{r}<>"",Q{r}<>""),IF(Q{r}<=N{r},1,0),"")'
        ws[f"AD{r}"] = f'=IF(AND(P{r}<>"",N{r}<>""),IF(P{r}<>N{r},1,0),"")'
        ws[f"AE{r}"] = f'=IF(AND(OR(U{r}="WIP",U{r}="On Hold"),M{r}<>""),TODAY()-M{r},"")'
        for col in ["I", "AA", "AB", "AC", "AD", "AE"]:
            ws[f"{col}{r}"].fill = AUTO_FILL; ws[f"{col}{r}"].font = font(color=DGRAY)
    for col in REQ:
        ws.conditional_formatting.add(f"{col}{FIRST}:{col}{LAST}",
            FormulaRule(formula=[f'AND($U{FIRST}="Done",${col}{FIRST}="")'], fill=RED))
    ws.conditional_formatting.add(f"Q{FIRST}:Q{LAST}",
        FormulaRule(formula=[f'AND($Q{FIRST}<>"",$N{FIRST}<>"",$Q{FIRST}>$N{FIRST})'], fill=AMBER))
    ws.conditional_formatting.add(f"AE{FIRST}:AE{LAST}",
        FormulaRule(formula=[f'AND(ISNUMBER($AE{FIRST}),$AE{FIRST}>60)'], fill=AMBER))
    ws.freeze_panes = "E3"
    ws.auto_filter.ref = f"A2:AE{LAST}"

# ---------------------------------------------------------------- OKR targets + sheets
O = wb.create_sheet("OKRs 2027")
K3 = wb.create_sheet("KR3 Pages")
K4 = wb.create_sheet("KR4 Tests")
K5 = wb.create_sheet("KR5 Templates")
K6 = wb.create_sheet("KR6 Brand Audit")
RV = wb.create_sheet("Review Log")

def header_row(ws, row, headers, widths=None):
    for j, h in enumerate(headers):
        c = ws.cell(row, 1 + j, h); c.font = font(bold=True, color="FFFFFF"); c.fill = H_FILL
        c.alignment = CENTER; c.border = BORDER
        if widths: ws.column_dimensions[CL(1 + j)].width = widths[j]
    ws.row_dimensions[row].height = 30

# --- Targets block (OKRs sheet top)
O["A1"] = f"OKRs {YEAR}: Grady Nata, Graphic Designer"; O["A1"].font = font(bold=True, size=14, color=VIOLET)
O["A2"] = "DRAFT, pending Jess. Targets are input cells (yellow): change them after the review and every formula follows."
O["A2"].font = font(italic=True, color="B00020")
O["A4"] = "Targets"; O["A4"].font = font(bold=True, size=12, color=VIOLET)
header_row(O, 5, ["Target", "Value", "Note"], [58, 12, 70])
targets = [
    ("T_ONTIME", "KR1 On time, minimum", 0.90, PCT, "Done tasks delivered by the Original Deadline"),
    ("T_ONTIME_STRETCH", "KR1 On time, stretch", 0.95, PCT, ""),
    ("T_REWORK", "KR2 Major rework, maximum", 0.15, PCT, "Major ÷ Done tasks with Revision Type logged"),
    ("T_FIRSTROUND", "KR2 First-round approval (0 or 1 rounds), minimum", None, PCT, "Set after Q1 2027 data"),
    ("T_KR3_WEEKS", "KR3 Weeks from PIC assigned to pages live", None, "0", "Agree once the F&O / BC PIC is in place"),
    ("T_TESTS", "KR4 Documented tests per quarter", 2, "0", "LinkedIn organic or ads, data from Kavinda's dashboard and LinkedIn analytics"),
    ("T_TEMPLATE_SHARE", "KR5 Share of tasks served from a template, minimum", None, PCT, "Set after Q1 2027 data"),
    ("T_AUDIT", "KR6 Brand audit pass rate, minimum", 0.90, PCT, "10 assets made outside design per month"),
    ("T_AUDIT_PASS", "KR6 Checks to pass an asset (out of 5)", 4, "0", "An asset passes with this many of the 5 checks"),
    ("T_COMPLETE", "Data complete, minimum before a score counts", 0.90, PCT, "Below this, scores show as provisional"),
]
from openpyxl.workbook.defined_name import DefinedName
T = {}
for i, (key, label, val, fmt, note) in enumerate(targets):
    r = 6 + i
    O.cell(r, 1, label).font = font()
    c = O.cell(r, 2, val); c.fill = INPUT_FILL; c.number_format = fmt; c.font = font(bold=True); c.border = BORDER
    O.cell(r, 3, note).font = font(color=DGRAY)
    T[key] = f"'OKRs 2027'!$B${r}"
    wb.defined_names[key] = DefinedName(key, attr_text=f"'OKRs 2027'!$B${r}")

# --- monthly grid
GR = 6 + len(targets) + 2
O.cell(GR, 1, "Monthly status (auto unless marked input)").font = font(bold=True, size=12, color=VIOLET)
months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
header_row(O, GR + 1, ["Key result", "Target"] + months + ["Source / how"])
O.column_dimensions["A"].width = 58
for j in range(12):
    O.column_dimensions[CL(3 + j)].width = 9
O.column_dimensions[CL(15)].width = 46

def qs(m):  # sheet for month
    return QSHEETS[(m - 1) // 3]

def mon_mask(s, m, col="Q"):
    return f"({rng(s,col)}<>\"\")*(MONTH({rng(s,col)})={m})"

grid = []
def kr1(m):
    s = qs(m)
    den = f"SUMPRODUCT(({rng(s,'AA')}=1)*({rng(s,'N')}<>\"\")*{mon_mask(s,m)})"
    num = f"SUMPRODUCT(({rng(s,'AA')}=1)*({rng(s,'N')}<>\"\")*{mon_mask(s,m)}*({rng(s,'Q')}<={rng(s,'N')}))"
    return f'=IF({den}=0,"",{num}/{den})'
def kr2(m):
    s = qs(m)
    den = f"SUMPRODUCT(({rng(s,'AA')}=1)*({rng(s,'S')}<>\"\")*{mon_mask(s,m)})"
    num = f"SUMPRODUCT(({rng(s,'AA')}=1)*({rng(s,'S')}=\"Major\")*{mon_mask(s,m)})"
    return f'=IF({den}=0,"",{num}/{den})'
def fr(m):
    s = qs(m)
    den = f"SUMPRODUCT(({rng(s,'AA')}=1)*({rng(s,'R')}<>\"\")*{mon_mask(s,m)})"
    num = f"SUMPRODUCT(({rng(s,'AA')}=1)*((({rng(s,'R')}&\"\")=\"0\")+(({rng(s,'R')}&\"\")=\"1\"))*{mon_mask(s,m)})"
    return f'=IF({den}=0,"",{num}/{den})'
def comp(m):
    s = qs(m)
    den = f"SUMPRODUCT(({rng(s,'AA')}=1)*{mon_mask(s,m)})"
    num = f"SUMPRODUCT(({rng(s,'AB')}=1)*{mon_mask(s,m)})"
    return f'=IF({den}=0,"",{num}/{den})'
def kr3(m):
    end = f"DATE({YEAR},{m+1},1)"
    return (f'=IF(DATE({YEAR},{m},1)>TODAY(),"",IF(COUNTA(\'KR3 Pages\'!$B$4:$B$53)=0,"",'
            f'COUNTIFS(\'KR3 Pages\'!$H$4:$H$53,"<"&{end})/COUNTA(\'KR3 Pages\'!$B$4:$B$53)))')
def kr4(m):
    return (f'=IF(DATE({YEAR},{m},1)>TODAY(),"",COUNTIFS(\'KR4 Tests\'!$L$4:$L$103,">="&DATE({YEAR},{m},1),'
            f'\'KR4 Tests\'!$L$4:$L$103,"<"&DATE({YEAR},{m+1},1)))')
def kr5a(m):
    return (f'=IF(OR(DATE({YEAR},{m},1)>TODAY(),COUNTA(\'KR5 Templates\'!$A$4:$A$63)=0),"",'
            f'COUNTIFS(\'KR5 Templates\'!$G$4:$G$63,"<"&DATE({YEAR},{m+1},1))/COUNTA(\'KR5 Templates\'!$A$4:$A$63))')
def kr5b(m):
    s = qs(m)
    den = f"SUMPRODUCT(({rng(s,'AA')}=1)*{mon_mask(s,m)})"
    num = f"SUMPRODUCT(({rng(s,'AA')}=1)*({rng(s,'L')}=\"Yes\")*{mon_mask(s,m)})"
    return f'=IF({den}=0,"",{num}/{den})'
def kr6(m):
    a = "'KR6 Brand Audit'"
    den = f"COUNTIFS({a}!$A$4:$A$303,\">=\"&DATE({YEAR},{m},1),{a}!$A$4:$A$303,\"<\"&DATE({YEAR},{m+1},1))"
    num = f"COUNTIFS({a}!$A$4:$A$303,\">=\"&DATE({YEAR},{m},1),{a}!$A$4:$A$303,\"<\"&DATE({YEAR},{m+1},1),{a}!$K$4:$K$303,1)"
    return f'=IF({den}=0,"",{num}/{den})'

grid_rows = [
    ("Objective 1: Deliver high-quality creative with speed and impact", None, None, None, None, None),
    ("KR1: 90% or more of Done tasks delivered by the Original Deadline", "=IF(T_ONTIME=\"\",\"\",T_ONTIME)", kr1, PCT, "ge", "Quarter tabs, by Deliver Time month"),
    ("KR2: 15% or less Major rework on Done tasks", "=IF(T_REWORK=\"\",\"\",T_REWORK)", kr2, PCT, "le", "Quarter tabs, Revision Type"),
    ("KR2b: First-round approval (0 or 1 feedback rounds)", "=IF(T_FIRSTROUND=\"\",\"\",T_FIRSTROUND)", fr, PCT, "ge", "Quarter tabs, Rounds. Target set after Q1"),
    ("KR3: Priority product pages (F&O, BC) live with new imagery, % of listed pages", None, kr3, PCT, None, "KR3 Pages sheet. Clock starts when a PIC is assigned"),
    ("KR3 status (input)", None, None, None, "kr3status", "Blocked: awaiting PIC / In progress / Live"),
    ("KR4: Documented A/B tests concluded (target per quarter)", "=IF(T_TESTS=\"\",\"\",T_TESTS)", kr4, "0", None, "KR4 Tests sheet, by Date concluded"),
    ("Objective 2: Build scalable and consistent design execution", None, None, None, None, None),
    ("KR5: Template families live, % of list", None, kr5a, PCT, None, "KR5 Templates sheet. List to come from Grady"),
    ("KR5b: Share of Done tasks served from a template", "=IF(T_TEMPLATE_SHARE=\"\",\"\",T_TEMPLATE_SHARE)", kr5b, PCT, "ge", "Quarter tabs, From template. Target set after Q1"),
    ("KR6: Brand audit pass rate (10 assets a month)", "=IF(T_AUDIT=\"\",\"\",T_AUDIT)", kr6, PCT, "ge", "KR6 Brand Audit sheet"),
    ("Data health", None, None, None, None, None),
    ("Data complete (Done rows with all required fields)", "=IF(T_COMPLETE=\"\",\"\",T_COMPLETE)", comp, PCT, "ge", "Quarter tabs, Complete column"),
]
r = GR + 2
for label, tgt, fn, fmt, cmp, src in grid_rows:
    a = O.cell(r, 1, label); a.alignment = WRAP; a.border = BORDER
    if fn is None and cmp != "kr3status":
        for j in range(15):
            O.cell(r, 1 + j).fill = SEC_FILL
        a.font = font(bold=True, color=VIOLET); r += 1; continue
    a.font = font()
    if tgt:
        t = O.cell(r, 2, tgt); t.number_format = fmt; t.font = font(bold=True); t.border = BORDER
    for m in range(1, 13):
        c = O.cell(r, 2 + m)
        c.border = BORDER; c.alignment = CENTER; c.font = font()
        if fn:
            c.value = fn(m); c.number_format = fmt
        else:
            c.fill = INPUT_FILL
    if cmp == "kr3status":
        dv = DataValidation(type="list", formula1=REF["KR3 Status"], allow_blank=True)
        O.add_data_validation(dv); dv.add(f"C{r}:N{r}")
        O[f"C{r}"] = "Blocked: awaiting PIC"
        O.conditional_formatting.add(f"C{r}:N{r}", CellIsRule(operator="equal", formula=['"Blocked: awaiting PIC"'], fill=GREY))
        O.conditional_formatting.add(f"C{r}:N{r}", CellIsRule(operator="equal", formula=['"Live"'], fill=GRN))
    if cmp in ("ge", "le"):
        rg = f"C{r}:N{r}"
        if cmp == "ge":
            good = f'AND(ISNUMBER(C{r}),ISNUMBER($B{r}),C{r}>=$B{r})'
            bad = f'AND(ISNUMBER(C{r}),ISNUMBER($B{r}),C{r}<$B{r})'
        else:
            good = f'AND(ISNUMBER(C{r}),ISNUMBER($B{r}),C{r}<=$B{r})'
            bad = f'AND(ISNUMBER(C{r}),ISNUMBER($B{r}),C{r}>$B{r})'
        O.conditional_formatting.add(rg, FormulaRule(formula=[good], fill=GRN))
        O.conditional_formatting.add(rg, FormulaRule(formula=[bad], fill=RED))
    s = O.cell(r, 15, src); s.font = font(color=DGRAY); s.alignment = WRAP; s.border = BORDER
    O.row_dimensions[r].height = 30
    r += 1
r += 1
O.cell(r, 1, "Green = on target. Red = off target. Blank = no data that month. Grey = KR3 blocked, not scored.").font = font(italic=True, color=DGRAY)
O.cell(r + 1, 1, "Monthly KR1, KR2 and KR5b read the quarter tab that holds that month. Move carried tasks to the tab of the quarter they are delivered in.").font = font(italic=True, color=DGRAY)
O.freeze_panes = O.cell(GR + 2, 3)

# --- KR3 Pages
K3["A1"] = "KR3: Priority product pages, new imagery"; K3["A1"].font = font(bold=True, size=13, color=VIOLET)
K3["A2"] = "Clock starts when a PIC is assigned. While a page has no PIC it shows Blocked and is not scored against you. Commerce shipped in 2026."
K3["A2"].font = font(italic=True, color=DGRAY)
header_row(K3, 3, ["Product", "Page", "PIC", "Blocker", "PIC assigned", "Weeks allowed", "Due (auto)", "Live date", "Status (auto)", "Notes"],
           [12, 34, 16, 30, 13, 10, 13, 13, 18, 40])
seed = [("F&O", "Page names TBC", "", "F&O expert on sick leave. New hire planned."),
        ("BC", "Page names TBC", "", "Waiting on F&O / BC PIC hire.")]
for i in range(50):
    rr = 4 + i
    if i < len(seed):
        for j, v in enumerate(seed[i]):
            K3.cell(rr, 1 + j, v)
    K3[f"F{rr}"] = f'=IF(OR(E{rr}="",T_KR3_WEEKS=""),"",T_KR3_WEEKS)'
    K3[f"G{rr}"] = f'=IF(OR(E{rr}="",NOT(ISNUMBER(F{rr}))),"",E{rr}+7*F{rr})'
    K3[f"I{rr}"] = (f'=IF(B{rr}="","",IF(H{rr}<>"","Live",IF(E{rr}="","Blocked: awaiting PIC",'
                    f'IF(AND(G{rr}<>"",TODAY()>G{rr}),"Late","In progress"))))')
    for col in "EGH":
        K3[f"{col}{rr}"].number_format = DATE
    for col in "ABCDEFGHIJ":
        K3[f"{col}{rr}"].border = BORDER; K3[f"{col}{rr}"].font = font()
    for col in "GI":
        K3[f"{col}{rr}"].fill = AUTO_FILL
K3.conditional_formatting.add("I4:I53", CellIsRule(operator="equal", formula=['"Late"'], fill=RED))
K3.conditional_formatting.add("I4:I53", CellIsRule(operator="equal", formula=['"Live"'], fill=GRN))
K3.conditional_formatting.add("I4:I53", CellIsRule(operator="equal", formula=['"Blocked: awaiting PIC"'], fill=GREY))
K3.freeze_panes = "A4"

# --- KR4 Tests
K4["A1"] = "KR4: A/B test log"; K4["A1"].font = font(bold=True, size=13, color=VIOLET)
K4["A2"] = "One row per test. Data from Kavinda's dashboard or LinkedIn analytics. A test counts when Date concluded is filled."
K4["A2"].font = font(italic=True, color=DGRAY)
header_row(K4, 3, ["#", "Date started", "Channel", "What we tested (hypothesis)", "Variant A", "Variant B", "Metric",
                   "Result A", "Result B", "Winner", "Decision / what changes", "Date concluded", "Data source"],
           [5, 12, 16, 40, 22, 22, 14, 10, 10, 9, 36, 13, 22])
dv = DataValidation(type="list", formula1=REF["Channel"], allow_blank=True); K4.add_data_validation(dv); dv.add("C4:C103")
dv = DataValidation(type="list", formula1='"A,B,No difference"', allow_blank=True); K4.add_data_validation(dv); dv.add("J4:J103")
for rr in range(4, 104):
    for col in "BL":
        K4[f"{col}{rr}"].number_format = DATE
    for j in range(13):
        K4.cell(rr, 1 + j).border = BORDER
K4.freeze_panes = "A4"

# --- KR5 Templates
K5["A1"] = "KR5: Template families"; K5["A1"].font = font(bold=True, size=13, color=VIOLET)
K5["A2"] = "List to come from Grady. A family is Live when it is built, documented and handed over in Canva. Fill Live date then."
K5["A2"].font = font(italic=True, color="B00020")
header_row(K5, 3, ["Template family", "Items in family", "Built", "Documented", "Handed over (Canva)", "Owner / requester",
                   "Live date", "Status (auto)", "Notes"], [28, 12, 9, 11, 12, 18, 13, 14, 40])
dv = DataValidation(type="list", formula1=REF["Yes/No"], allow_blank=True); K5.add_data_validation(dv); dv.add("C4:E63")
for rr in range(4, 64):
    K5[f"G{rr}"].number_format = DATE
    K5[f"H{rr}"] = (f'=IF(A{rr}="","",IF(G{rr}<>"","Live",IF(AND(C{rr}="Yes",D{rr}="Yes",E{rr}="Yes"),"Ready: add Live date",'
                    f'IF(C{rr}="Yes","In progress","Not started"))))')
    K5[f"H{rr}"].fill = AUTO_FILL
    for j in range(9):
        K5.cell(rr, 1 + j).border = BORDER
K5.conditional_formatting.add("H4:H63", CellIsRule(operator="equal", formula=['"Live"'], fill=GRN))
K5.freeze_panes = "A4"

# --- KR6 Audit
K6["A1"] = "KR6: Monthly brand audit"; K6["A1"].font = font(bold=True, size=13, color=VIOLET)
K6["A2"] = "Each month, pick 10 assets made outside design (sales decks, Canva edits, partner material). Mark each check Y or N."
K6["A2"].font = font(italic=True, color=DGRAY)
header_row(K6, 3, ["Audit date", "Asset", "Made by (team)", "Link", "Logo correct", "Palette on-brand", "Fonts correct",
                   "Spacing and hierarchy", "Imagery on-brand", "Score (auto)", "Pass (auto)", "Fix note"],
           [12, 30, 16, 22, 10, 10, 10, 11, 10, 9, 8, 36])
dv = DataValidation(type="list", formula1='"Y,N"', allow_blank=True); K6.add_data_validation(dv); dv.add("E4:I303")
dv = DataValidation(type="list", formula1=REF["Team"], allow_blank=True); K6.add_data_validation(dv); dv.add("C4:C303")
for rr in range(4, 304):
    K6[f"A{rr}"].number_format = DATE
    K6[f"J{rr}"] = f'=IF(A{rr}="","",COUNTIF(E{rr}:I{rr},"Y"))'
    K6[f"K{rr}"] = f'=IF(A{rr}="","",IF(J{rr}>=T_AUDIT_PASS,1,0))'
    for col in "JK":
        K6[f"{col}{rr}"].fill = AUTO_FILL
    for j in range(12):
        K6.cell(rr, 1 + j).border = BORDER
K6.conditional_formatting.add("K4:K303", CellIsRule(operator="equal", formula=["0"], fill=RED))
K6.freeze_panes = "A4"

# --- Review log
RV["A1"] = "Monthly review with Kaspar (15 min)"; RV["A1"].font = font(bold=True, size=13, color=VIOLET)
RV["A2"] = "Three lines before each review: what moved, why, what you need. Agreed actions after."
RV["A2"].font = font(italic=True, color=DGRAY)
header_row(RV, 3, ["Date", "What moved", "Why", "What I need from you", "Agreed actions", "Owner", "Due"],
               [12, 40, 40, 36, 40, 14, 12])
for rr in range(4, 40):
    for col in "AG":
        RV[f"{col}{rr}"].number_format = DATE
    for j in range(7):
        RV.cell(rr, 1 + j).border = BORDER; RV.cell(rr, 1 + j).alignment = WRAP

# ---------------------------------------------------------------- Dashboard
D = wb.create_sheet("Dashboard", 0)
D.sheet_view.showGridLines = False
D["A1"] = f"Design performance {YEAR}: Grady Nata"; D["A1"].font = font(bold=True, size=16, color=VIOLET)
D["A2"] = "Live from the quarter tabs. Read top to bottom: headline scores, load, brief quality, risks, 2026 baseline."
D["A2"].font = font(italic=True, color=DGRAY)
widths = {"A": 46, "B": 12, "C": 12, "D": 12, "E": 12, "F": 12, "G": 12, "H": 3}
for k, v in widths.items():
    D.column_dimensions[k].width = v

def qsum(fmt):  # fmt uses {s}
    return "+".join(fmt.format(s=s) for s in QSHEETS)

def section(row, title):
    D.cell(row, 1, title).font = font(bold=True, size=12, color=VIOLET)
    return row + 1

def dhead(row, labels):
    for j, h in enumerate(labels):
        c = D.cell(row, 1 + j, h); c.font = font(bold=True, color="FFFFFF"); c.fill = H_FILL
        c.alignment = CENTER; c.border = BORDER

def R(s, c):
    return rng(s, c)

# ratio builders: return (num_fmt, den_fmt) using {s}
RAT = {
    "ontime": ("SUM({R_AC})", "COUNT({R_AC})"),
    "ontime_adj": ('SUMIFS({R_AC},{R_T},"<>External")', 'COUNTIFS({R_AC},">=0",{R_T},"<>External")'),
    "rework": ('COUNTIFS({R_AA},1,{R_S},"Major")', 'COUNTIFS({R_AA},1,{R_S},"<>")'),
    "first": ('SUMPRODUCT(({R_AA}=1)*((({R_R}&"")="0")+(({R_R}&"")="1")))', 'COUNTIFS({R_AA},1,{R_R},"<>")'),
    "complete": ("SUM({R_AB})", "SUM({R_AA})"),
    "template": ('COUNTIFS({R_AA},1,{R_L},"Yes")', "SUM({R_AA})"),
}
def fill(f, s):
    return f.format(**{f"R_{c}": R(s, c) for c in ["AA", "AB", "AC", "AD", "AE", "S", "T", "R", "L", "U", "J", "I", "H", "F", "G", "K", "N", "Q"]})
def ratio(key, s=None):
    n, d = RAT[key]
    if s:
        N, Dd = fill(n, s), fill(d, s)
    else:
        N = "+".join(fill(n, x) for x in QSHEETS); Dd = "+".join(fill(d, x) for x in QSHEETS)
    return f'=IF(({Dd})=0,"",({N})/({Dd}))'
def count(expr, s=None):
    if s:
        return "=" + fill(expr, s)
    return "=" + "+".join(fill(expr, x) for x in QSHEETS)

row = 4
row = section(row, "1. Headline scores")
dhead(row, ["Metric", "Target", "Q1", "Q2", "Q3", "Q4", "Year to date"]); row += 1
head_start = row
metrics = [
    ("Done tasks counted", None, ("c", "SUM({R_AA})"), "0", None),
    ("Weighted load (size points)", None, ("c", "SUMIFS({R_I},{R_AA},1)"), "0", None),
    ("KR1 On time (raw, vs Original Deadline)", "=IF(T_ONTIME=\"\",\"\",T_ONTIME)", ("r", "ontime"), PCT, "ge"),
    ("On time, excl. External delays (context only)", None, ("r", "ontime_adj"), PCT, None),
    ("KR2 Major rework rate", "=IF(T_REWORK=\"\",\"\",T_REWORK)", ("r", "rework"), PCT, "le"),
    ("KR2b First-round approval (0 or 1 rounds)", "=IF(T_FIRSTROUND=\"\",\"\",T_FIRSTROUND)", ("r", "first"), PCT, "ge"),
    ("KR5b Served from a template", "=IF(T_TEMPLATE_SHARE=\"\",\"\",T_TEMPLATE_SHARE)", ("r", "template"), PCT, "ge"),
    ("Data complete (required fields on Done rows)", "=IF(T_COMPLETE=\"\",\"\",T_COMPLETE)", ("r", "complete"), PCT, "ge"),
]
COMPLETE_ROW = head_start + 7
for label, tgt, (kind, key), fmt, cmp in metrics:
    D.cell(row, 1, label).font = font(); D.cell(row, 1).border = BORDER
    if tgt:
        c = D.cell(row, 2, tgt); c.number_format = fmt
    D.cell(row, 2).border = BORDER; D.cell(row, 2).font = font(bold=True); D.cell(row, 2).alignment = CENTER
    for j, s in enumerate(QSHEETS + [None]):
        c = D.cell(row, 3 + j)
        c.value = ratio(key, s) if kind == "r" else count(key, s)
        c.number_format = fmt; c.border = BORDER; c.alignment = CENTER; c.font = font(bold=(j == 4))
    if cmp:
        rg = f"C{row}:G{row}"
        op = ">=" if cmp == "ge" else "<="
        bad = "<" if cmp == "ge" else ">"
        prov = f'AND(ISNUMBER(C{row}),ISNUMBER(C${COMPLETE_ROW}),C${COMPLETE_ROW}<T_COMPLETE)'
        if label.startswith("Data complete"):
            prov = "FALSE"
        D.conditional_formatting.add(rg, FormulaRule(formula=[prov], fill=GREY, stopIfTrue=True))
        D.conditional_formatting.add(rg, FormulaRule(formula=[f'AND(ISNUMBER(C{row}),ISNUMBER($B{row}),C{row}{op}$B{row})'], fill=GRN))
        D.conditional_formatting.add(rg, FormulaRule(formula=[f'AND(ISNUMBER(C{row}),ISNUMBER($B{row}),C{row}{bad}$B{row})'], fill=RED))
    row += 1
D.cell(row, 1, "Green = on target. Red = off. Grey = provisional (data under the completeness minimum). Blank target = set after Q1.").font = font(italic=True, color=DGRAY)
row += 2

# Load by team
row = section(row, "2. Load: who the work is for")
dhead(row, ["Team", "Q1 tasks", "Q2 tasks", "Q3 tasks", "Q4 tasks", "YTD tasks", "YTD points"]); row += 1
for team in lists["Team"] + ["(blank)"]:
    crit = '""' if team == "(blank)" else f'"{team}"'
    D.cell(row, 1, team).font = font(); D.cell(row, 1).border = BORDER
    for j, s in enumerate(QSHEETS):
        D.cell(row, 2 + j, f"=COUNTIFS({R(s,'AA')},1,{R(s,'F')},{crit})")
    D.cell(row, 6, "=" + "+".join(f"COUNTIFS({R(s,'AA')},1,{R(s,'F')},{crit})" for s in QSHEETS))
    D.cell(row, 7, "=" + "+".join(f"SUMIFS({R(s,'I')},{R(s,'AA')},1,{R(s,'F')},{crit})" for s in QSHEETS))
    for j in range(2, 8):
        D.cell(row, j).border = BORDER; D.cell(row, j).alignment = CENTER; D.cell(row, j).font = font()
    row += 1
row += 1

# By asset type and size (YTD)
row = section(row, "3. What the work is (year to date)")
dhead(row, ["Asset type / Size", "Tasks", "Points", "On time %", "Rework %", "Multi-round %", ""]); row += 1
def ytd_ratio(numf, denf):
    N = "+".join(numf(s) for s in QSHEETS); Dd = "+".join(denf(s) for s in QSHEETS)
    return f'=IF(({Dd})=0,"",({N})/({Dd}))'
def breakdown(col, val):
    v = f'"{val}"'
    cells = [
        "=" + "+".join(f"COUNTIFS({R(s,'AA')},1,{R(s,col)},{v})" for s in QSHEETS),
        "=" + "+".join(f"SUMIFS({R(s,'I')},{R(s,'AA')},1,{R(s,col)},{v})" for s in QSHEETS),
        ytd_ratio(lambda s: f"SUMIFS({R(s,'AC')},{R(s,col)},{v})", lambda s: f'COUNTIFS({R(s,"AC")},">=0",{R(s,col)},{v})'),
        ytd_ratio(lambda s: f'COUNTIFS({R(s,"AA")},1,{R(s,"S")},"Major",{R(s,col)},{v})', lambda s: f'COUNTIFS({R(s,"AA")},1,{R(s,"S")},"<>",{R(s,col)},{v})'),
        ytd_ratio(lambda s: f'SUMPRODUCT(({R(s,"AA")}=1)*({R(s,col)}={v})*((({R(s,"R")}&"")="2")+(({R(s,"R")}&"")="3+")))',
                  lambda s: f'COUNTIFS({R(s,"AA")},1,{R(s,"R")},"<>",{R(s,col)},{v})'),
    ]
    return cells
for col, vals in (("G", lists["Asset type"]), ("H", lists["Size"])):
    for val in vals:
        lab = val if col == "G" else f"Size {val}"
        D.cell(row, 1, lab).font = font(bold=(col == "H")); D.cell(row, 1).border = BORDER
        for j, f in enumerate(breakdown(col, val)):
            c = D.cell(row, 2 + j, f); c.border = BORDER; c.alignment = CENTER; c.font = font()
            c.number_format = "0" if j < 2 else PCT
        row += 1
row += 1

# Brief quality
row = section(row, "4. Brief quality vs outcome (year to date)")
dhead(row, ["Brief Clarity", "Tasks", "Late %", "Rework %", "Multi-round %", "", ""]); row += 1
for val in lists["Brief Clarity"]:
    cells = breakdown("K", val)
    D.cell(row, 1, val).font = font(); D.cell(row, 1).border = BORDER
    late = ytd_ratio(lambda s: f'COUNTIFS({R(s,"AC")},0,{R(s,"K")},"{val}")', lambda s: f'COUNTIFS({R(s,"AC")},">=0",{R(s,"K")},"{val}")')
    for j, f in enumerate([cells[0], late, cells[3], cells[4]]):
        c = D.cell(row, 2 + j, f); c.border = BORDER; c.alignment = CENTER; c.font = font()
        c.number_format = "0" if j == 0 else PCT
    row += 1
D.cell(row, 1, "2026 reference: Partial briefs needed a revision 69% of the time (9 of 13) vs 34% for Clear (24 of 71), Q2 2026.").font = font(italic=True, color=DGRAY)
row += 2

# Risks
row = section(row, "5. Risks to raise")
dhead(row, ["Risk", "", "Q1", "Q2", "Q3", "Q4", "Now / YTD"]); row += 1
risks = [
    ("WIP or On Hold for more than 60 days", 'COUNTIFS({R_AE},">60")'),
    ("Open 'No deadline' asks (not Done or Canceled)", 'COUNTIFS({R_J},"No deadline",{R_U},"<>Done",{R_U},"<>Canceled")'),
    ("Deadlines moved after the brief", "SUM({R_AD})"),
    ("Done rows missing required fields", "SUM({R_AA})-SUM({R_AB})"),
    ("Late deliveries", 'COUNTIFS({R_AC},0)'),
]
for label, expr in risks:
    D.cell(row, 1, label).font = font(); D.cell(row, 1).border = BORDER
    for j, s in enumerate(QSHEETS + [None]):
        c = D.cell(row, 3 + j, count(expr, s)); c.border = BORDER; c.alignment = CENTER; c.font = font()
    D.conditional_formatting.add(f"C{row}:G{row}", CellIsRule(operator="greaterThan", formula=["0"], fill=AMBER))
    row += 1
row += 1

# OKR snapshot
row = section(row, "6. Other KRs (detail on their sheets)")
dhead(row, ["Key result", "Target", "Now", "", "", "", ""]); row += 1
snap = [
    ("KR3 Priority pages live (% of listed)", None, "=IF(COUNTA('KR3 Pages'!$B$4:$B$53)=0,\"\",COUNTIF('KR3 Pages'!$I$4:$I$53,\"Live\")/COUNTA('KR3 Pages'!$B$4:$B$53))", PCT),
    ("KR3 Pages blocked: awaiting PIC", None, "=COUNTIF('KR3 Pages'!$I$4:$I$53,\"Blocked: awaiting PIC\")", "0"),
    ("KR4 Tests concluded this year (target per quarter)", "=IF(T_TESTS=\"\",\"\",T_TESTS)", "=COUNTIFS('KR4 Tests'!$L$4:$L$103,\">=\"&DATE(%d,1,1))" % YEAR, "0"),
    ("KR5 Template families live (% of list)", None, "=IF(COUNTA('KR5 Templates'!$A$4:$A$63)=0,\"List pending\",COUNTIF('KR5 Templates'!$H$4:$H$63,\"Live\")/COUNTA('KR5 Templates'!$A$4:$A$63))", PCT),
    ("KR6 Brand audit pass rate, year to date", "=IF(T_AUDIT=\"\",\"\",T_AUDIT)", "=IF(COUNT('KR6 Brand Audit'!$K$4:$K$303)=0,\"\",SUM('KR6 Brand Audit'!$K$4:$K$303)/COUNT('KR6 Brand Audit'!$K$4:$K$303))", PCT),
]
for label, tgt, f, fmt in snap:
    D.cell(row, 1, label).font = font(); D.cell(row, 1).border = BORDER
    c = D.cell(row, 2, tgt); c.number_format = fmt; c.border = BORDER; c.alignment = CENTER; c.font = font(bold=True)
    c = D.cell(row, 3, f); c.number_format = fmt; c.border = BORDER; c.alignment = CENTER; c.font = font(bold=True)
    row += 1
row += 1

# 2026 baseline
row = section(row, "7. 2026 baseline (from the 2026 tracker, as of 17 Dec 2026)")
dhead(row, ["2026 quarter", "Done tasks", "On time raw", "On time excl. Ext.", "Major rework", "Revision Type logged", ""]); row += 1
base = [("Q2 (Mar-Jun)", 93, 0.8065, 0.8721, 0.0211, "91 of 95"),
        ("Q3 (Jul-Sep)", 94, 0.9362, 0.9670, 0.0, "42 of 94"),
        ("Q4 (Oct-Dec, to 17 Dec)", 59, 0.9322, 0.9322, 0.0156, "5 of 64")]
for b in base:
    for j, v in enumerate(b):
        c = D.cell(row, 1 + j, v); c.border = BORDER; c.font = font(); c.alignment = CENTER if j else Alignment()
        if j in (2, 3, 4): c.number_format = PCT
    row += 1
D.cell(row, 1, "Q3 and Q4 2026 rework is not reliable: blank Revision Type counted as no rework. Use Q2 2026 as the rework reference.").font = font(italic=True, color="B00020")
D.freeze_panes = "A4"

# ---------------------------------------------------------------- How to use
HW = wb.create_sheet("How to use", 1)
HW.column_dimensions["A"].width = 120
lines = [
    ("How to use this tracker", "h"),
    ("Every task, at hand-off (about 1 minute)", "s"),
    ("Log the task on the tab of the quarter it is delivered in. Fill the yellow columns. A Done row turns red until every one of them is filled.", ""),
    ("Original Deadline is set at the brief and never edited. If the deadline is renegotiated, put the new date in Current Deadline.", ""),
    ("Rounds = feedback rounds before sign-off. 0 = approved as delivered.", ""),
    ("Revision Type: Major = structural redesign after first submission. Copy tweaks and PIC content updates = Minor. Nothing = None.", ""),
    ("Size: S (1 pt) resize or adapt, M (2 pt) new single asset, L (4 pt) new concept or multi-asset, XL (8 pt) campaign, event or video. Hours are a rough guide only.", ""),
    ("Line items under one brief: one row each, Parent # pointing to the first row. Fill Brief and PIC on every row.", ""),
    ("Put X in Exclude to drop a row from every metric (reference links, duplicate versions).", ""),
    ("Rules the numbers follow", "s"),
    ("A blank is never a pass. On time and rework count a row only when the fields they need are filled.", ""),
    ("On time = Deliver Time on or before Original Deadline. The 'excl. External' figure is context only. The KR is the raw figure.", ""),
    ("A score with Data complete under the minimum (OKRs 2027, Targets) shows grey on the Dashboard: provisional.", ""),
    ("Carried tasks: when a task crosses a quarter, cut the row and paste it into the next tab, with Carried from filled. It counts where it is delivered.", ""),
    ("Friday, 10 minutes", "s"),
    ("Clear red cells. Review WIP and On Hold over 60 days (Days open turns amber): drop, cancel, or reschedule with Kaspar.", ""),
    ("Monthly, 15 minutes with Kaspar", "s"),
    ("Open the Dashboard. Write three lines in Review Log before the call: what moved, why, what you need.", ""),
    ("KR sheets", "s"),
    ("KR3 Pages: list the F&O and BC pages. While a page has no PIC it shows Blocked and is not scored. Fill PIC assigned to start the clock.", ""),
    ("KR4 Tests: one row per A/B test. It counts when Date concluded is filled.", ""),
    ("KR5 Templates: the family list is pending from Grady. A family counts as Live when its Live date is filled.", ""),
    ("KR6 Brand Audit: 10 assets made outside design each month, five Y/N checks each.", ""),
    ("Targets: all on OKRs 2027. DRAFT, pending Jess. Change them there and every sheet follows.", ""),
]
for i, (t, k) in enumerate(lines):
    c = HW.cell(1 + i, 1, t); c.alignment = WRAP
    c.font = font(bold=True, size=14, color=VIOLET) if k == "h" else font(bold=True, size=11, color=VIOLET) if k == "s" else font(size=10)

# tab colors
D.sheet_properties.tabColor = VIOLET
for s in QSHEETS: wb[s].sheet_properties.tabColor = BLUE
O.sheet_properties.tabColor = GOLD
for s in (K3, K4, K5, K6): s.sheet_properties.tabColor = GREEN
order = ["Dashboard", "How to use"] + QSHEETS + ["OKRs 2027", "KR3 Pages", "KR4 Tests", "KR5 Templates", "KR6 Brand Audit", "Review Log", "Lists"]
wb._sheets = [wb[n] for n in order]
wb.active = 0
wb.save(OUT)
print("saved", OUT)
