#!/usr/bin/env python3
from pathlib import Path
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.util import Inches, Pt

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "版本备份/20260923-周历对齐与版本演化重构/第04次课课件-修改前.pptx"
OUTPUT = ROOT / "第04次课课件.pptx"

PURPLE = RGBColor(91, 75, 183)
PURPLE_DARK = RGBColor(70, 56, 153)
PALE_PURPLE = RGBColor(246, 244, 253)
TEAL = RGBColor(38, 158, 153)
PALE_TEAL = RGBColor(235, 248, 248)
RED = RGBColor(220, 83, 104)
PALE_RED = RGBColor(253, 239, 242)
INK = RGBColor(41, 45, 62)
MUTED = RGBColor(91, 99, 119)
LINE = RGBColor(216, 211, 238)
WHITE = RGBColor(255, 255, 255)
CODE_BG = RGBColor(38, 42, 56)
FONT = "Microsoft YaHei"
MONO = "Menlo"


def delete_content(slide):
    for shape in list(slide.shapes):
        x, y = shape.left / 914400, shape.top / 914400
        if x < 0.25 or y >= 7.08:
            continue
        slide.shapes._spTree.remove(shape._element)


def text(slide, value, x, y, w, h, size=20, color=INK, bold=False,
         align=PP_ALIGN.LEFT, font=FONT, margin=0.03, valign=MSO_ANCHOR.TOP):
    box = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    box.text_frame.clear()
    box.text_frame.word_wrap = True
    box.text_frame.margin_left = Inches(margin)
    box.text_frame.margin_right = Inches(margin)
    box.text_frame.margin_top = Inches(margin)
    box.text_frame.margin_bottom = Inches(margin)
    box.text_frame.vertical_anchor = valign
    p = box.text_frame.paragraphs[0]
    p.text = value
    p.alignment = align
    p.font.name = font
    p.font.size = Pt(size)
    p.font.bold = bold
    p.font.color.rgb = color
    return box


def rect(slide, x, y, w, h, fill, line=None, radius=True):
    shape = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE,
        Inches(x), Inches(y), Inches(w), Inches(h))
    shape.fill.solid(); shape.fill.fore_color.rgb = fill
    shape.line.color.rgb = line or fill
    return shape


def header(slide, title, page, tag="v0.3"):
    text(slide, title, .58, .27, 10.75, .58, 25, INK, True, valign=MSO_ANCHOR.MIDDLE)
    line = rect(slide, .58, .97, 12.17, .02, LINE, radius=False)
    badge = rect(slide, 11.7, .27, 1.05, .35, PALE_PURPLE, LINE)
    text(slide, tag, 11.7, .275, 1.05, .32, 13, PURPLE_DARK, True, PP_ALIGN.CENTER,
         valign=MSO_ANCHOR.MIDDLE)
    # Footer is created by base_frame().


def base_frame(slide, page):
    rect(slide, 0, 0, .2, 7.5, PURPLE_DARK, radius=False)
    rect(slide, .18, 7.15, 13.15, .35, PALE_PURPLE, PALE_PURPLE, radius=False)
    rect(slide, .55, 7.11, 12.25, .01, LINE, LINE, radius=False)
    text(slide, "编程能力提升｜实践一｜第04次课", .62, 7.17, 4.3, .24, 10, MUTED)
    text(slide, "选课系统 v0.3｜SQL数据操作", 5.08, 7.17, 3.2, .24, 11, INK, False, PP_ALIGN.CENTER)
    text(slide, f"{page:02d} / 28", 11.55, 7.17, 1.25, .24, 11, INK, False, PP_ALIGN.RIGHT)


def bullets(slide, items, x=.82, y=1.35, w=7.1, h=4.9, color=INK):
    box = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = box.text_frame; tf.clear(); tf.word_wrap = True
    tf.margin_left = Inches(.04); tf.margin_right = Inches(.04)
    for i, item in enumerate(items):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = item
        p.font.name = FONT; p.font.size = Pt(20); p.font.color.rgb = color
        p.space_after = Pt(14)
        p.level = 0
        p.text = f"{i+1:02d}  {item}"
    return box


def note(slide, heading, body, x=8.45, y=1.38, w=3.8, h=4.45, tone="teal"):
    fill, accent = (PALE_TEAL, TEAL) if tone == "teal" else (PALE_RED, RED)
    rect(slide, x, y, w, h, fill, accent)
    text(slide, heading, x+.3, y+.3, w-.6, .42, 17, accent, True)
    text(slide, body, x+.3, y+1.05, w-.6, h-1.35, 19, INK, False,
         valign=MSO_ANCHOR.TOP)


def code_output(slide, code, result, insight, page, title):
    header(slide, title, page)
    rect(slide, .72, 1.35, 7.15, 4.8, CODE_BG, CODE_BG)
    text(slide, "SQL", 1.02, 1.62, 1, .3, 14, TEAL, True, font=MONO)
    text(slide, code, 1.02, 2.05, 6.55, 3.65, 17, WHITE, font=MONO)
    rect(slide, 8.25, 1.35, 4.15, 2.45, PALE_TEAL, TEAL)
    text(slide, "预期结果", 8.55, 1.65, 3.5, .35, 16, TEAL, True)
    text(slide, result, 8.55, 2.15, 3.45, 1.3, 18, INK, font=MONO)
    text(slide, insight, 8.35, 4.25, 3.95, 1.45, 18, MUTED)


def table(slide, rows, x, y, w, h, widths=None, font_size=17):
    shape = slide.shapes.add_table(len(rows), len(rows[0]), Inches(x), Inches(y), Inches(w), Inches(h))
    tbl = shape.table
    if widths:
        for i, width in enumerate(widths): tbl.columns[i].width = Inches(width)
    for r, row in enumerate(rows):
        for c, value in enumerate(row):
            cell = tbl.cell(r, c)
            cell.text = value
            cell.fill.solid(); cell.fill.fore_color.rgb = PURPLE if r == 0 else (PALE_PURPLE if r % 2 else WHITE)
            cell.margin_left = Inches(.08); cell.margin_right = Inches(.08)
            cell.margin_top = Inches(.05); cell.margin_bottom = Inches(.05)
            for p in cell.text_frame.paragraphs:
                p.font.name = FONT; p.font.size = Pt(font_size)
                p.font.bold = r == 0; p.font.color.rgb = WHITE if r == 0 else INK
                p.alignment = PP_ALIGN.CENTER if c == 0 else PP_ALIGN.LEFT
    return shape


def flow(slide, steps, y=2.35, colors=None):
    colors = colors or [PALE_PURPLE] * len(steps)
    n = len(steps); gap = .28; total = 11.7
    w = (total - gap * (n - 1)) / n
    x = .8
    for i, step in enumerate(steps):
        fill = colors[i]
        accent = PURPLE if fill == PALE_PURPLE else (TEAL if fill == PALE_TEAL else RED)
        rect(slide, x, y, w, 1.1, fill, accent)
        text(slide, step, x+.1, y+.12, w-.2, .85, 17, INK, True, PP_ALIGN.CENTER,
             valign=MSO_ANCHOR.MIDDLE)
        if i < n-1:
            text(slide, "›", x+w, y+.32, gap, .4, 24, MUTED, True, PP_ALIGN.CENTER)
        x += w + gap


def build():
    prs = Presentation()
    prs.slide_width = 12192000
    prs.slide_height = 6858000
    blank = prs.slide_layouts[6]
    for page in range(1, 29):
        slide = prs.slides.add_slide(blank)
        base_frame(slide, page)

    # 1 Cover
    s = prs.slides[0]
    text(s, "编程能力提升 · 实践一", .72, .62, 5.6, .4, 18, PURPLE, True)
    text(s, "SQL数据操作", .72, 1.35, 7.6, .8, 34, INK, True)
    text(s, "让选课系统 v0.3 产生可验证证据", .75, 2.43, 7.7, .55, 24, MUTED)
    rect(s, .72, 3.15, 7.55, .04, PURPLE, radius=False)
    text(s, "第04次课｜教师教学版", .75, 3.4, 3.8, .38, 18, INK, True)
    text(s, "查询 → 增删改 → 风险恢复 → 版本演化证据", .75, 3.93, 7.5, .45, 19, TEAL, True)
    rect(s, 9.18, 1.1, 3.25, 3.61, PALE_PURPLE, LINE)
    text(s, "本课操作基线", 9.48, 1.47, 2.65, .35, 17, PURPLE, True, PP_ALIGN.CENTER)
    text(s, "v0.3", 9.42, 2.05, 2.78, .72, 34, PURPLE_DARK, True, PP_ALIGN.CENTER)
    rect(s, 9.64, 2.95, 2.35, 1.15, WHITE, PURPLE)
    text(s, "SQL基础练习", 9.82, 3.22, 2.0, .55, 19, INK, True, PP_ALIGN.CENTER,
         valign=MSO_ANCHOR.MIDDLE)
    flow(s, ["读取事实", "安全修改", "保存证据", "发现缺口"], y=5.5)
    text(s, "周历第4次：SELECT、INSERT、UPDATE、DELETE、排序、聚合与无WHERE风险", .83, 6.72, 11.7, .32, 16, MUTED)

    # 2
    s=prs.slides[1]; header(s,"周历要求怎样落实到本课",2)
    table(s, [["周历动作","课堂落实","留下的证据"],
              ["演示","SELECT、增删改、排序、聚合","正式SQL与终端结果"],
              ["完成","学生修改条件并运行","个人运行记录"],
              ["检查","无WHERE风险与ROLLBACK","前后数据对比"],
              ["课后","完成SQL基础练习","GitHub提交目录"]], .8,1.35,11.7,4.9,[2.2,4.7,4.8],18)
    text(s,"本课不深入多表JOIN、JDBC、索引与EXPLAIN；这些内容进入后续课次。",.85,6.45,11.5,.38,18,TEAL,True,PP_ALIGN.CENTER)

    # 3
    s=prs.slides[2]; header(s,"固定实验基线：所有人从同一状态开始",3)
    bullets(s,["数据库：lesson04_demo，可由脚本重复重建","核心对象：Student、Course、TeachingClass、Enrollment","扩展对象：School、CourseSharing、AcademicTerm","固定编号使SQL结果、错误与验收可以复现"])
    note(s,"课堂开始前", "运行 00_v02_schema.sql、00_v02_seed.sql、01_sharing_migration.sql、02_sharing_seed.sql。\n\n先核对行数，再开始修改。")

    # 4
    s=prs.slides[3]; header(s,"从业务问题定位表、条件和输出",4)
    table(s, [["业务问题","数据来源","条件","输出"],
              ["哪些班开放？","teaching_class","status='OPEN'","班级、教师、容量"],
              ["容量最大的班？","teaching_class","全部班级","按capacity降序"],
              ["每门课有几个班？","teaching_class","按course_id分组","课程、班级数"]],.8,1.45,11.7,4.5,[3.2,2.7,2.6,3.2],17)
    text(s,"先用业务语言明确“一行代表什么”，再写SQL。",1.1,6.25,11.0,.42,20,TEAL,True,PP_ALIGN.CENTER)

    # 5
    s=prs.slides[4]; header(s,"一条SELECT怎样形成可复核证据",5)
    flow(s,["提出问题","预测结果","执行SQL","核对行数","解释差异"],2.0,[PALE_PURPLE,PALE_TEAL,PALE_PURPLE,PALE_TEAL,PALE_PURPLE])
    text(s,"证据最少包含：业务问题、实际SQL、关键结果、结论。",1.0,4.25,11.2,.5,22,INK,True,PP_ALIGN.CENTER)
    note(s,"不能只截结果", "没有SQL就无法复现；没有业务问题就无法判断查询是否正确。",3.15,4.9,7.0,1.75,"red")

    # 6
    s=prs.slides[5]; header(s,"修改数据前后的安全流程",6)
    flow(s,["同条件SELECT","BEGIN","执行DML","复查结果","COMMIT或ROLLBACK"],2.1,[PALE_TEAL,PALE_PURPLE,PALE_RED,PALE_TEAL,PALE_PURPLE])
    text(s,"课堂危险操作全部进入事务，确认前不提交。",1.0,4.3,11.2,.48,22,RED,True,PP_ALIGN.CENTER)
    text(s,"影响行数与预期不一致时立即ROLLBACK，并重新检查WHERE条件。",1.15,5.25,11.0,.45,19,MUTED,False,PP_ALIGN.CENTER)

    # 7
    s=prs.slides[6]; header(s,"v0.3中本课使用哪些对象",7)
    flow(s,["Student","Enrollment","TeachingClass","Course"],1.8,[PALE_TEAL,PALE_PURPLE,PALE_TEAL,PALE_PURPLE])
    flow(s,["School","CourseSharing","AcademicTerm"],3.65,[PALE_PURPLE,PALE_TEAL,PALE_PURPLE])
    text(s,"第04次课以单表操作为主；关系用于解释外键和约束错误。",1.0,5.65,11.2,.5,20,INK,True,PP_ALIGN.CENTER)

    # 8
    s=prs.slides[7]; header(s,"初始数据快照：先记录再操作",8)
    table(s,[["对象","固定数据","用途"],["Student","S001、S002、E001、E002、X001","正常与外校场景"],
             ["Course","MATH101","课程基线"],["TeachingClass","MATH101-01、02","筛选、排序、聚合"],
             ["Enrollment","S001 / MATH101-01","新增与重复约束"]],.8,1.35,11.7,4.9,[2.6,4.7,4.8],17)
    text(s,"任何演示结果都应能回到这张快照。",1.0,6.45,11.2,.36,18,TEAL,True,PP_ALIGN.CENTER)

    # 9
    s=prs.slides[8]; header(s,"本课SQL操作地图",9)
    flow(s,["读取事实\nSELECT","组织结果\nORDER BY","统计事实\n聚合","新增事实\nINSERT"],1.65)
    flow(s,["确认范围\nSELECT","修改事实\nUPDATE","删除临时数据\nDELETE","恢复基线\nROLLBACK"],3.65,[PALE_TEAL,PALE_RED,PALE_RED,PALE_TEAL])
    text(s,"每次修改都从查询开始，以复查或回滚结束。",1.0,5.85,11.2,.45,20,INK,True,PP_ALIGN.CENTER)

    code_output(prs.slides[9],"SELECT class_id, class_name, capacity\nFROM teaching_class;","MATH101-01  高等数学01班  40\nMATH101-02  高等数学02班  35","SELECT决定输出列；FROM决定事实来源。",10,"SELECT和FROM回答什么")
    code_output(prs.slides[10],"SELECT class_id, teacher_name\nFROM teaching_class\nWHERE status = 'OPEN'\n  AND capacity >= 40;","MATH101-01  张老师","WHERE逐行判断条件。先预测哪些行保留。",11,"WHERE只保留满足条件的行")
    code_output(prs.slides[11],"SELECT class_id, capacity\nFROM teaching_class\nORDER BY capacity DESC, class_id ASC;","MATH101-01  40\nMATH101-02  35","增加第二排序列，使并列结果也保持稳定。",12,"ORDER BY让结果可以重复核对")
    code_output(prs.slides[12],"SELECT count(*) AS class_count,\n       min(capacity) AS min_capacity,\n       max(capacity) AS max_capacity,\n       round(avg(capacity), 1) AS avg_capacity\nFROM teaching_class;","2  |  35  |  40  |  37.5","聚合把多行压缩为一行统计结果。",13,"聚合把多行变成统计值")
    code_output(prs.slides[13],"SELECT course_id, count(*) AS class_count\nFROM teaching_class\nGROUP BY course_id\nORDER BY course_id;","MATH101  |  2","GROUP BY决定结果中一行代表哪一组。",14,"GROUP BY决定统计粒度")
    code_output(prs.slides[14],"BEGIN;\nINSERT INTO enrollment\n  (student_id,class_id,course_id,term_id)\nVALUES\n  ('S002','MATH101-02','MATH101','2026-FALL');\nSELECT count(*) FROM enrollment;\nROLLBACK;","事务内：2\n回滚后：1","新增后立即复查；课堂演示用ROLLBACK恢复基线。",15,"INSERT增加一条选课事实")
    code_output(prs.slides[15],"INSERT INTO enrollment\n  (student_id,class_id,course_id,term_id)\nVALUES\n  ('S001','MATH101-02','MATH101','2026-FALL');","ERROR: duplicate key value\nviolates unique constraint","错误来自“同一学生、课程、学期唯一”的数据库约束。",16,"约束会拒绝错误INSERT")

    # 17
    s=prs.slides[16]; header(s,"UPDATE前先用同一条件锁定目标",17)
    code="SELECT sharing_id, quota\nFROM course_sharing\nWHERE course_id='MATH101'\n  AND partner_school_id='PARTNER'\n  AND term_id='2026-FALL';"
    rect(s,.75,1.35,7.25,4.9,CODE_BG,CODE_BG); text(s,code,1.05,1.8,6.6,3.7,17,WHITE,font=MONO)
    note(s,"检查标准","结果必须恰好1行。\n\n0行：条件写错。\n多行：条件不足或数据约束缺失。",8.4,1.35,3.9,3.4)
    text(s,"确认唯一目标后，UPDATE复用完全相同的WHERE条件。",8.45,5.15,3.8,.8,18,RED,True,PP_ALIGN.CENTER)

    code_output(prs.slides[17],"BEGIN;\nUPDATE course_sharing\nSET quota = 2\nWHERE course_id='MATH101'\n  AND partner_school_id='PARTNER'\n  AND term_id='2026-FALL';\nSELECT quota FROM course_sharing\nWHERE partner_school_id='PARTNER';","UPDATE 1\nquota = 2","影响行数必须与前置SELECT预测一致。演示后ROLLBACK。",18,"UPDATE后检查影响行数")
    code_output(prs.slides[18],"BEGIN;\nINSERT INTO student VALUES\n  ('TMP01','临时学生','ACTIVE','YNU');\nDELETE FROM student\nWHERE student_id='TMP01';\nSELECT count(*) FROM student\nWHERE student_id='TMP01';\nROLLBACK;","DELETE 1\ncount = 0","只删除本次创建的临时数据；真实基线不受影响。",19,"DELETE前检查引用和范围")
    code_output(prs.slides[19],"BEGIN;\nUPDATE course_sharing SET quota = 0;\nSELECT sharing_id, quota\nFROM course_sharing\nORDER BY sharing_id;\n-- 此处不得COMMIT","两条协议都变为 quota=0","遗漏WHERE会改变整张表。影响行数异常就是停止信号。",20,"无WHERE会改变整张表")

    # 21
    s=prs.slides[20]; header(s,"ROLLBACK恢复实验基线",21)
    flow(s,["BEGIN","误改2行","SELECT发现异常","ROLLBACK","再次SELECT"],2.0,[PALE_PURPLE,PALE_RED,PALE_TEAL,PALE_PURPLE,PALE_TEAL])
    table(s,[["检查点","PARTNER quota","OTHER quota"],["操作前","1","2"],["误改后","0","0"],["ROLLBACK后","1","2"]],2.2,4.0,8.9,2.0,[3.1,2.9,2.9],17)

    # 22
    s=prs.slides[21]; header(s,"完整演示：查、改、验、恢复",22)
    table(s,[["脚本","课堂动作","成功标志"],["03_basic_queries.sql","SELECT、排序、聚合","结果与快照一致"],
             ["04_insert_constraints.sql","成功INSERT与约束失败","错误可解释"],
             ["05_update_delete_safety.sql","定向修改、删除、无WHERE回滚","基线恢复"],
             ["06_acceptance_checks.sql","自动复核","AC-301..306 PASS"]],.75,1.35,11.85,4.9,[3.2,4.4,4.25],17)
    text(s,"学生改变一个条件，先写预期，再运行并记录差异。",1.0,6.45,11.2,.36,18,TEAL,True,PP_ALIGN.CENTER)

    # 23
    s=prs.slides[22]; header(s,"v0.3已经能够证明什么",23)
    table(s,[["已有能力","运行证据","仍未回答"],["保存学生、课程、教学班","固定种子与查询结果","历史成绩"],
             ["保存本学期选课","Enrollment记录","是否通过"],["拒绝同期重复选课","UNIQUE错误","是否允许重修"],
             ["查询容量并新增记录","SELECT与INSERT","并发时是否超卖"]],.75,1.35,11.85,4.95,[3.25,4.0,4.6],17)
    text(s,"版本演化从“仍未回答”的真实问题开始。",1.0,6.48,11.2,.34,18,TEAL,True,PP_ALIGN.CENTER)

    # 24
    s=prs.slides[23]; header(s,"新请求：未通过者申请重修",24,"v0.3→v0.4")
    text(s,"教务处提出的新规则",.8,1.35,5.4,.42,18,PURPLE,True)
    text(s,"“未通过课程的学生可以在后续学期重修；已通过者能否再次修读由课程策略决定。”",.95,2.0,5.7,2.1,24,INK,True)
    note(s,"判断所需事实","学生过去是否修读？\n成绩是多少？\n是否通过？\n课程采用哪种重修策略？",7.1,1.35,5.1,3.85)
    text(s,"这些事实在v0.3中尚不存在。",1.0,5.55,11.2,.52,22,RED,True,PP_ALIGN.CENTER)

    # 25
    s=prs.slides[24]; header(s,"现有Enrollment为什么回答不了",25,"v0.3→v0.4")
    table(s,[["v0.3字段","能证明","不能证明"],["student_id","谁选过","学习结果"],["course_id / class_id","选了什么","成绩"],
             ["term_id","何时选","是否通过"],["enrolled_at","记录时间","是否允许重修"]],.8,1.35,11.7,4.7,[3.1,3.8,4.8],18)
    text(s,"缺少事实时，SQL写得再复杂也不能产生正确判断。",1.0,6.25,11.2,.48,20,RED,True,PP_ALIGN.CENTER)

    # 26
    s=prs.slides[25]; header(s,"v0.4需要同时改变哪些制品",26,"v0.3→v0.4")
    table(s,[["层次","v0.3","v0.4差分"],["需求","保存选课事实","依据历史结果判断重修"],["数据","无成绩与通过状态","final_score、passed、retake_policy"],
             ["规则","同期同课程唯一","FAILED_ONLY或ALLOW_IMPROVEMENT"],["实现","独立SQL","PreparedStatement与事务"],
             ["测试","单次操作","重修、回滚、最后一席并发"]],.65,1.3,12.0,5.2,[2.0,4.1,5.9],16)
    text(s,"需求、数据、规则和事务边界共同变化，才形成v0.4。",1.0,6.58,11.2,.32,17,TEAL,True,PP_ALIGN.CENTER)

    # 27
    s=prs.slides[26]; header(s,"查询与INSERT之间还有并发窗口",27,"v0.3→v0.4")
    table(s,[["时刻","请求A","请求B","数据库"],["T1","查询余量=1","","0人"],["T2","","查询余量=1","0人"],
             ["T3","INSERT成功","","1人"],["T4","","INSERT成功","2人：超卖"]],.75,1.35,11.85,4.65,[1.5,3.2,3.2,3.95],18)
    text(s,"第05次课把“检查余量”和“写入”放入同一JDBC事务，并锁定目标教学班。",.9,6.25,11.5,.55,19,RED,True,PP_ALIGN.CENTER)

    # 28
    s=prs.slides[27]; header(s,"本课提交与第05次课入口",28,"v0.3→v0.4")
    table(s,[["课堂形成","GitHub提交","第05次课继续"],["查询、排序、聚合结果","01_select.sql、02_aggregate.sql","多表连接"],
             ["INSERT及约束错误","03_insert.sql","PreparedStatement"],["UPDATE、DELETE与回滚","04_update.sql、05_delete.sql","JDBC事务"],
             ["v0.3能力与缺口说明","test-report-v0.3.md","实现v0.4"],["个人运行证据","Commit与贡献记录","最后一席并发检查"]],.6,1.25,12.15,5.25,[3.5,4.2,4.45],16)
    text(s,"退出检查：解释一条SQL、一个风险和一项v0.4升级依据。",1.0,6.62,11.2,.28,17,TEAL,True,PP_ALIGN.CENTER)

    prs.save(OUTPUT)


if __name__ == "__main__":
    build()
