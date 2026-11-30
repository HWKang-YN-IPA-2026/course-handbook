# 教师演示：有效评审意见

观察：README只写`mvn test`，而实践二发布门要求生成可交付JAR。影响：复核者无法确认打包阶段。建议：把发布验证命令改为`mvn clean test package`并记录JAR路径。作者修订后由评审者重新运行。
