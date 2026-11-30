import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const workspaceDir = "/Users/khw/Documents/Codex/Class/Improvement of Programming Ability";
const lessonDir = path.join(workspaceDir, "课程方案/第05次课");
const buildDir = path.join(lessonDir, ".build-20260924");
const skillDir = "/Users/khw/.codex/plugins/cache/openai-primary-runtime/presentations/26.909.12148/skills/presentations";
const finalPath = path.join(lessonDir, ".validated-v1.1.1", "第05次课课件-周历对齐与版本演化版-v1.1.1.pptx");
const pythonExecutable = "/Users/khw/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3";
await fs.mkdir(buildDir, { recursive: true });

const { finalizePresentation } = await import(pathToFileURL(path.join(skillDir, "container_tools/artifact_tool_utils.mjs")).href);

const C = { purple: "#5B4BB7", dark: "#463899", pale: "#F6F4FD", teal: "#269E99", paleTeal: "#EBF8F8", red: "#DC5368", paleRed: "#FDEFF2", ink: "#292D3E", muted: "#5B6377", line: "#D8D3EE", white: "#FFFFFF", code: "#262A38" };
const FONT = "PingFang SC";
const MONO = "Menlo";
const pres = Presentation.create({ slideSize: { width: 1280, height: 720 } });

function box(slide, x, y, w, h, fill="none", line="none", radius=0) {
  return slide.shapes.add({ geometry: radius ? "roundRect" : "rect", position: { left:x, top:y, width:w, height:h }, fill, line: { fill: line, width: line === "none" ? 0 : 1 }, radius });
}
function txt(slide, value, x, y, w, h, size=22, color=C.ink, bold=false, align="left", font=FONT) {
  const s=slide.shapes.add({ geometry:"textbox", position:{left:x,top:y,width:w,height:h}, fill:"none", line:{fill:"none",width:0} });
  s.text=value; s.text.style={typeface:font,fontSize:size,bold,color,alignment:align,verticalAlignment:"middle",autoFit:"shrinkText",wrap:true}; return s;
}
function frame(slide, page, tag="v0.4") {
  slide.background.fill=C.white; box(slide,0,0,18,720,C.dark,C.dark); box(slide,18,681,1262,39,C.pale,C.pale);
  txt(slide,"编程能力提升｜实践一｜第05次课",58,686,390,25,12,C.muted,false);
  txt(slide,"连接查询与JDBC｜选课系统 v0.4",445,686,390,25,13,C.ink,false,"center");
  txt(slide,`${String(page).padStart(2,"0")} / 28`,1110,686,110,25,13,C.ink,false,"right");
  if(page>1){ box(slide,58,92,1165,2,C.line,C.line); box(slide,1120,28,100,34,C.pale,C.line,12); txt(slide,tag,1120,29,100,31,14,C.dark,true,"center"); }
}
function title(slide, value, page, tag="v0.4") { frame(slide,page,tag); txt(slide,value,58,24,1025,54,34,C.ink,true); }
function note(slide, head, body, x, y, w, h, tone="teal") { const fill=tone==="red"?C.paleRed:C.paleTeal, accent=tone==="red"?C.red:C.teal; box(slide,x,y,w,h,fill,accent,14); txt(slide,head,x+22,y+14,w-44,31,17,accent,true); txt(slide,body,x+22,y+52,w-44,h-65,20,C.ink,false); }
function code(slide, head, content, x, y, w, h) { box(slide,x,y,w,h,C.code,C.code,12); txt(slide,head,x+20,y+12,w-40,25,14,C.teal,true,"left",MONO); txt(slide,content,x+20,y+44,w-40,h-56,17,C.white,false,"left",MONO); }
function columns(slide, leftHead,leftBody,rightHead,rightBody, y=130) { note(slide,leftHead,leftBody,70,y,535,460,"teal"); note(slide,rightHead,rightBody,640,y,535,460,"red"); }
function flow(slide, items, y=230, colors=[]) { const gap=24,w=(1120-gap*(items.length-1))/items.length; let x=72; items.forEach((it,i)=>{const fill=colors[i]||C.pale; const accent=fill===C.paleRed?C.red:fill===C.paleTeal?C.teal:C.purple; box(slide,x,y,w,92,fill,accent,14); txt(slide,it,x+10,y+10,w-20,72,18,C.ink,true,"center"); if(i<items.length-1) txt(slide,"›",x+w,y+22,gap,40,26,C.muted,true,"center"); x+=w+gap;}); }
function rows(slide, data, x=70,y=130,w=1135,h=450, widths=null, fs=17) { const rh=h/data.length; const weights=widths||Array(data[0].length).fill(1); const total=weights.reduce((a,b)=>a+b,0); data.forEach((row,r)=>{let cx=x; row.forEach((v,c)=>{const cw=w*weights[c]/total; const fill=r===0?C.purple:(r%2?C.pale:C.white); box(slide,cx,y+r*rh,cw,rh,fill,C.line); txt(slide,String(v),cx+10,y+r*rh+5,cw-20,rh-10,fs,r===0?C.white:C.ink,r===0,c===0?"center":"left"); cx+=cw;});}); }
function notes(slide, text) { slide.speakerNotes.textFrame.setText(text); }

// 1
{const s=pres.slides.add(); frame(s,1); txt(s,"编程能力提升 · 实践一",68,55,520,34,18,C.purple,true); txt(s,"连接查询与 JDBC",68,130,720,68,48,C.ink,true); txt(s,"把选课系统 v0.3 变成可运行的 v0.4",70,218,800,50,28,C.muted,false); box(s,70,290,760,4,C.purple,C.purple); txt(s,"第05次课｜教师教学版",70,320,410,36,20,C.ink,true); txt(s,"JOIN　JAR　classpath　PreparedStatement　事务",70,375,900,42,22,C.teal,true); box(s,930,115,250,300,C.pale,C.line,18); txt(s,"版本输出",955,145,200,30,18,C.purple,true,"center"); txt(s,"v0.4",955,205,200,70,50,C.dark,true,"center"); txt(s,"可运行\n可复现\n可验收",970,300,170,90,21,C.ink,true,"center"); flow(s,["读取v0.3证据","取得连接结果","接入Java程序","形成v0.4"],545,[C.pale,C.paleTeal,C.pale,C.paleTeal]);}

// 2
{const s=pres.slides.add(); title(s,"本次课逐项落实课程周历",2); rows(s,[["周历动作","课堂操作","留下的证据"],["多表连接","逐步JOIN并核对粒度","04_join_query.sql"],["Course0 / Course1","先失败，再加入驱动运行","终端失败与恢复输出"],["PreparedStatement","绑定学生编号并读取结果","Java源码与ROWS=1"],["错误分析","笛卡尔积、字段、别名错误","原始信息与修复结果"],["课后作业","JDBC增删改查、配置读取","GitHub可复现制品"]],70,125,1135,470,[2.2,4.6,4.2],17); txt(s,"100分钟：10证据｜20连接｜15类路径｜20JDBC｜20事务｜12练习｜3提交",90,615,1090,38,18,C.teal,true,"center");}

// 3
{const s=pres.slides.add(); title(s,"v0.3是本课唯一输入基线",3,"v0.3"); columns(s,"已经运行通过","Student、Course、TeachingClass、Enrollment\nSchool、CourseSharing、AcademicTerm\n同期同课程唯一约束\n共享协议、合作校配额与总容量","仍然无法回答","历史成绩是多少？\n学生是否已经通过？\n课程允许哪种重修？\n最后一个名额会不会被同时占用？"); notes(s,"引用第04次课运行证据，不重新建立另一套数据模型。");}

// 4
{const s=pres.slides.add(); title(s,"两个可复现问题触发v0.4",4,"v0.3→v0.4"); note(s,"业务请求","未通过者可以在后续学期重修；已通过者能否再次修读，由课程策略决定。",70,135,530,190); note(s,"并发实验","两个请求先后查询时都看到余量为1，随后分别插入，结果可能超过容量。",635,135,540,190,"red"); flow(s,["需要历史结果","需要重修策略","需要原子事务","需要并发验收"],420,[C.paleTeal,C.pale,C.paleRed,C.paleTeal]); txt(s,"先有可观察缺口，再决定模型和程序怎样修改。",100,565,1080,45,23,C.ink,true,"center");}

// 5
{const s=pres.slides.add(); title(s,"v0.3到v0.4的完整证据链",5,"v0.3→v0.4"); rows(s,[["层次","v0.3缺口","v0.4增量","验收证据"],["需求","没有历史重修规则","重修资格、原子选课","规则用例"],["模型与数据","无成绩、通过状态、策略","新增字段和历史样例","AC-401—403"],["查询与程序","独立SQL","JOIN、配置、JDBC服务","Course1"],["事务与并发","查询和写入分离","事务、行锁、统一回滚","AC-404—411"]],60,125,1160,425,[1.7,3.1,3.7,2.5],16); txt(s,"变化跨越需求、模型、数据、程序、事务和验收，因此形成v0.4。",85,585,1110,48,21,C.teal,true,"center"); txt(s,"JDBC负责实现这些变化。",420,635,440,28,16,C.muted,false,"center");}

// 6
{const s=pres.slides.add(); title(s,"连接查询先定义结果粒度",6); txt(s,"业务问题",78,135,210,32,18,C.purple,true); txt(s,"查询S002的历史修读记录，用于判断能否重修。",78,175,1010,45,25,C.ink,true); note(s,"一行代表","一名学生在一个学期的一次课程修读结果",70,270,500,160); note(s,"结果必须包含","学生编号、姓名、课程、学期、最终成绩、是否通过",610,270,565,160); txt(s,"先确定“一行代表什么”，才能判断JOIN是否重复或遗漏。",100,520,1080,48,22,C.red,true,"center");}

// 7
{const s=pres.slides.add(); title(s,"四张表提供一次历史修读事实",7); flow(s,["Student\n学生身份","Enrollment\n修读事实","Course\n课程名称","AcademicTerm\n学期名称"],220,[C.paleTeal,C.pale,C.paleTeal,C.pale]); txt(s,"连接键",80,370,150,32,17,C.purple,true); txt(s,"student_id　　　　　　course_id　　　　　　term_id",230,370,920,40,20,C.ink,true,"center",MONO); note(s,"选择Enrollment作为中心","成绩、通过状态、课程和学期都属于一次修读记录。",260,465,760,125);}

// 8
{const s=pres.slides.add(); title(s,"JOIN按业务路径逐步增加",8); code(s,"SQL",`SELECT s.student_id, s.student_name,\n       c.course_name, t.term_name,\n       e.final_score, e.passed\nFROM student s\nJOIN enrollment e ON e.student_id=s.student_id\nJOIN course c ON c.course_id=e.course_id\nJOIN academic_term t ON t.term_id=e.term_id\nWHERE s.student_id='S002';`,65,125,760,490); note(s,"逐步核对","1. Student连接Enrollment后行数\n2. 增加Course后课程是否正确\n3. 增加AcademicTerm后学期是否正确\n4. 最后加入筛选和排序",855,145,350,360);}

// 9
{const s=pres.slides.add(); title(s,"正确结果可以直接支持重修判断",9); code(s,"运行命令",`psql -X -h localhost -d lesson05_demo \\\n  -f database/04_join_query.sql`,70,135,610,155); rows(s,[["student_id","course_name","term","score","passed"],["S002","高等数学","2026-SPRING","45.00","false"]],70,330,1135,150,[2,2.5,2.5,1.5,1.5],16); note(s,"观察结论","S002有历史修读记录且未通过。课程策略为FAILED_ONLY时，可以进入后续选课检查。",720,135,485,155); txt(s,"预期行数：1",480,535,320,42,23,C.teal,true,"center");}

// 10
{const s=pres.slides.add(); title(s,"错误结果先看症状，再定位连接或字段",10); rows(s,[["故障","可观察症状","定位依据","修复方向"],["漏写连接条件","行数异常增大","出现笛卡尔积","补齐ON条件"],["e.score不存在","SQLSTATE 42703","字段未定义","查表结构，改为final_score"],["别名使用错误","缺少FROM子句项","定义了s却引用student","统一使用别名"]],65,125,1150,420,[2.2,3.2,2.7,2.9],16); code(s,"课堂文件",`database/05_join_error_lab.sql\n按段执行，不加入自动准备脚本`,300,575,680,70);}

// 11
{const s=pres.slides.add(); title(s,"JAR保存驱动类，classpath决定JVM去哪里找",11); flow(s,["Java源码\n调用JDBC","pgJDBC JAR\n提供Driver","classpath\n列出搜索位置","PostgreSQL\n建立连接"],220,[C.pale,C.paleTeal,C.paleRed,C.paleTeal]); note(s,"本项目的驱动",`org.postgresql:postgresql:42.7.13\n\nMaven复制到 target/dependency/`,265,420,750,145);}

// 12
{const s=pres.slides.add(); title(s,"同一个类只改变classpath，结果就会改变",12); code(s,"不含驱动JAR",`java -cp target/classes \\\n  edu.ynu.p1.v04.Course0DriverCheck\n\nClassNotFoundException:\norg.postgresql.Driver`,65,130,550,360); code(s,"加入驱动JAR",`java -cp 'target/classes:target/dependency/*' \\\n  edu.ynu.p1.v04.Course0DriverCheck\n\nDRIVER_OK org.postgresql.Driver\nJAR=.../postgresql-42.7.13.jar`,650,130,565,360); txt(s,"-cp后的冒号分隔两个搜索位置；引号保留通配符给Java处理。",95,555,1090,45,20,C.teal,true,"center");}

// 13
{const s=pres.slides.add(); title(s,"Course0把驱动加载失败变成可观察证据",13); code(s,"Course0DriverCheck.java",`Class<?> driver = Class.forName(\n    "org.postgresql.Driver");\nString source = driver.getProtectionDomain()\n    .getCodeSource().getLocation().toString();\nSystem.out.println("DRIVER_OK " + driver.getName());\nSystem.out.println("JAR=" + source);`,70,135,700,400); note(s,"教师操作","先运行缺少JAR的命令，保留异常；再加入JAR，核对实际加载位置。",815,155,390,185); note(s,"学生说明","失败发生在类加载阶段，尚未尝试连接数据库。",815,380,390,140,"red");}

// 14
{const s=pres.slides.add(); title(s,"Course1连接数据库并执行参数化JOIN",14); code(s,"一键演示",`./prepare_database.sh lesson05_demo\n./demo_course0_course1.sh lesson05_demo`,65,135,650,165); note(s,"输出顺序","1. Course0-A预期失败\n2. Course0-B输出DRIVER_OK\n3. Course1输出S002历史记录\n4. 末行ROWS=1",760,135,445,260); flow(s,["加载配置","建立连接","绑定参数","读取结果"],465,[C.pale,C.paleTeal,C.pale,C.paleTeal]);}

// 15
{const s=pres.slides.add(); title(s,"JDBC查询由六个可检查步骤组成",15); flow(s,["读取配置","打开Connection","准备SQL","绑定参数","执行查询","关闭资源"],225,[C.pale,C.paleTeal,C.pale,C.paleTeal,C.pale,C.paleTeal]); txt(s,"try-with-resources负责关闭Connection、PreparedStatement和ResultSet。",100,405,1080,48,22,C.ink,true,"center"); note(s,"课堂检查点","学生在源码中逐一指出六个步骤，并说明每一步失败时会看到什么。",265,500,750,120);}

// 16
{const s=pres.slides.add(); title(s,"配置文件和环境变量提供连接参数",16); code(s,"config.example.properties",`db.url=jdbc:postgresql://localhost:5432/lesson05_demo\ndb.user=your_user\ndb.password=your_password`,65,135,620,180); code(s,"环境变量覆盖配置文件",`DB_URL=jdbc:postgresql://localhost:5432/lesson05_demo \\\nDB_USER="$USER" DB_PASSWORD='' \\\njava -Dfile.encoding=UTF-8 -cp \\\n'target/classes:target/dependency/*' ...`,65,355,620,210); note(s,"提交规则","提交 config.example.properties 和读取代码。\n\n不要提交 config.properties、真实用户口令或本机绝对路径。",735,155,455,285,"red");}

// 17
{const s=pres.slides.add(); title(s,"PreparedStatement把SQL结构和输入分开",17); code(s,"Course1JoinQuery.java",`String sql = "... WHERE s.student_id = ?";\ntry (PreparedStatement ps =\n       connection.prepareStatement(sql)) {\n    ps.setString(1, studentId);\n    try (ResultSet rows = ps.executeQuery()) {\n        ...\n    }\n}`,65,135,700,405); note(s,"参数编号从1开始","问号是参数位置。`setString(1, studentId)`只绑定值，不改变SQL结构。",810,160,390,170); note(s,"课堂修改","把S002改为S001，先预测行数和passed，再运行核对。",810,380,390,150);}

// 18
{const s=pres.slides.add(); title(s,"ResultSet按列名读取每一行",18); code(s,"读取循环",`while (rows.next()) {\n  System.out.printf("%s | %s | %s%n",\n    rows.getString("student_id"),\n    rows.getObject("final_score"),\n    rows.getObject("passed"));\n}\nSystem.out.println("ROWS=" + count);`,65,140,670,360); rows(s,[["读取动作","含义"],["rows.next()","移动到下一行"],["getString(...) ","读取文本列"],["getObject(...) ","保留NULL或实际值"],["ROWS=1","核对结果粒度"]],790,140,410,360,[2.2,2.8],16);}

// 19
{const s=pres.slides.add(); title(s,"Course1的命令、输入和结果形成完整证据",19); code(s,"命令",`DB_URL=jdbc:postgresql://localhost:5432/lesson05_demo \\\njava -Dfile.encoding=UTF-8 \\\n  -cp 'target/classes:target/dependency/*' \\\n  edu.ynu.p1.v04.Course1JoinQuery S002`,65,125,720,220); code(s,"预期关键输出",`S002 | ... | 高等数学 | ... | 45.00 | false\nROWS=1`,65,390,720,125); note(s,"证据检查","类名、参数、classpath、数据库名、结果列和行数必须与仓库制品一致。",830,160,365,235);}

// 20
{const s=pres.slides.add(); title(s,"v0.4迁移补齐历史事实和重修策略",20,"v0.3→v0.4"); rows(s,[["对象","新增内容","用途"],["Course","retake_policy","FAILED_ONLY或ALLOW_IMPROVEMENT"],["Enrollment","final_score","0—100或NULL"],["Enrollment","passed","历史是否通过"],["测试数据","2026-SPRING","S001通过、S002未通过"],["并发数据","CS102-01容量1","两名学生竞争最后一席"]],65,125,1150,430,[2.2,4.2,4.6],16); txt(s,"迁移脚本从v0.3继续执行，不重新创建平行数据库。",120,590,1040,38,20,C.teal,true,"center");}

// 21
{const s=pres.slides.add(); title(s,"固定规则顺序保证拒绝原因稳定",21); flow(s,["锁定教学班","检查学生","历史重修","同期重复"],170,[C.paleTeal,C.pale,C.paleRed,C.pale]); flow(s,["跨校协议与配额","总容量","写入并提交"],360,[C.paleTeal,C.paleRed,C.paleTeal]); note(s,"本课统一约定","历史资格先于同期重复。PPT、EnrollmentService和IntegrationCheck都采用这一顺序。",265,525,750,105);}

// 22
{const s=pres.slides.add(); title(s,"一次选课使用一个事务边界",22); code(s,"EnrollmentService.enroll",`connection.setAutoCommit(false);\ntry {\n  lockClass(...);\n  checkRules(...);\n  insertEnrollment(...);\n  connection.commit();\n} catch (RuleViolation problem) {\n  connection.rollback();\n}`,65,135,650,390); note(s,"提交路径","全部检查通过，写入选课记录，然后COMMIT。",760,150,430,145); note(s,"拒绝路径","任何规则失败都ROLLBACK，不留下部分写入。",760,350,430,145,"red");}

// 23
{const s=pres.slides.add(); title(s,"没有锁时，两个请求都可能看到最后一席",23); rows(s,[["时刻","请求A","请求B","数据库事实"],["T1","查询余量=1","","0人"],["T2","","查询余量=1","0人"],["T3","INSERT成功","","1人"],["T4","","INSERT成功","2人：超卖"]],70,135,1135,360,[1.2,3,3,3.2],17); txt(s,"问题出在查询与写入之间的时间窗口。",150,545,980,45,23,C.red,true,"center");}

// 24
{const s=pres.slides.add(); title(s,"FOR UPDATE让最后一席检查串行执行",24); flow(s,["A锁定班级行","A检查并写入","A提交释放锁","B取得锁","B看到已满并回滚"],210,[C.paleTeal,C.pale,C.paleTeal,C.pale,C.paleRed]); code(s,"锁定SQL",`SELECT ...\nFROM teaching_class tc JOIN course c ...\nWHERE tc.class_id=?\nFOR UPDATE OF tc`,335,390,610,145); txt(s,"锁定对象是目标教学班行。",425,565,430,35,19,C.teal,true,"center");}

// 25
{const s=pres.slides.add(); title(s,"集成检查用数据库事实证明v0.4",25); rows(s,[["验收","场景","预期"],["AC-404","已通过者再次修读","RETAKE_NOT_ALLOWED"],["AC-405","未通过者重修","ENROLLED"],["AC-406","同学期重复","DUPLICATE_TERM_COURSE"],["AC-407—409","跨校协议与配额","拒绝、成功、配额满"],["AC-410—411","两请求竞争最后一席","一个成功，库内恰好1人"]],65,120,1150,440,[1.9,4.2,4.9],16); code(s,"自动验证",`./run_checks.sh lesson05_demo\nALL LESSON-05 CHECKS PASSED`,335,585,610,65);}

// 26
{const s=pres.slides.add(); title(s,"故障诊断按发生阶段定位",26); rows(s,[["阶段","症状","先检查"],["编译 / 类加载","ClassNotFoundException","classpath是否含pgJDBC JAR"],["建立连接","Connection refused","服务、端口、数据库名"],["执行SQL","SQLSTATE 42703","真实字段名和迁移状态"],["JOIN结果","行数异常","一行含义、ON条件、筛选"],["读取参数","参数索引或类型错误","问号数量、setXxx编号"],["输出中文","终端显示乱码","-Dfile.encoding=UTF-8"]],65,120,1150,480,[2.2,4,4.8],15);}

// 27
{const s=pres.slides.add(); title(s,"课堂练习保留预测、运行和修复证据",27); rows(s,[["任务","操作","当堂检查"],["修改参数","S002改为S001，先预测结果","行数、成绩、passed正确"],["修复连接","修复遗漏的ON条件","结果恢复到预期粒度"],["修复字段","将不存在的score改为真实字段","记录SQLSTATE和修复后输出"],["解释类路径","比较Course0两条命令","指出JAR实际加载位置"]],70,125,1135,410,[2.2,5,3.8],16); note(s,"退出检查","提交一条实际命令、一段关键输出和一句结论。",295,570,690,80);}

// 28
{const s=pres.slides.add(); title(s,"课后提交与第06次课入口",28); rows(s,[["必交制品","验收要求","目录"],["JDBC增删改查","四类操作可从空库复现","deliverables/lesson-05/src/"],["配置读取","示例配置可提交，真实口令不入库","config.example.properties"],["PreparedStatement查询","至少一个参数化多表查询","src/ + 运行输出"],["错误分析","原始信息、原因、修复后结果","error-analysis.md"],["测试与说明","命令、实际结果、追踪关系","tests/、test-report.md、README.md"]],55,115,1170,440,[3.2,4.8,4],15); txt(s,"第06次课将从Git tag lesson-05-submission开始完整验收、定位缺陷并检查交付。",90,590,1100,45,20,C.teal,true,"center");}

const candidatePath=path.join(buildDir,"candidate.pptx");
await fs.mkdir(path.dirname(finalPath), { recursive: true });
await (await PresentationFile.exportPptx(pres)).save(candidatePath);
const result=await finalizePresentation({
  workspaceDir,
  candidatePath,
  finalPath,
  pythonExecutable,
  integrityValidatorPath:path.join(skillDir,"container_tools/inspect_presentation_package_integrity.py"),
  layoutValidatorPath:path.join(skillDir,"container_tools/inspect_presentation_layout_geometry.py"),
  layoutArgs:["--expected-slide-size-emu","12192000,6858000","--validate-heading-fit"],
  explicitTotalSlideCount:28,
  requiredNativeTableOwnerSlides:[],
  requiredNativeChartOwnerSlides:[],
  fontPolicy:{basis:"design",families:[FONT,MONO],scriptFonts:{ea:FONT}},
  verifyArtifactToolImport:true,
  receiptPath:path.join(buildDir,"validation-v1.1.1.json")
});
console.log(JSON.stringify(result,null,2));
