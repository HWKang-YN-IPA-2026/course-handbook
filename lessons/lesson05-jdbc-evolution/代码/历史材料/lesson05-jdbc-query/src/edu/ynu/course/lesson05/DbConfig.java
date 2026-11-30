package edu.ynu.course.lesson05;

import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;

public record DbConfig(String url, String user, String password) {
    public static DbConfig load() {
        Properties properties = new Properties();
        try (InputStream input = DbConfig.class.getResourceAsStream("/config.properties")) {
            if (input == null) {
                throw new IllegalStateException("缺少resources/config.properties，请从示例文件复制");
            }
            properties.load(input);
        } catch (IOException e) {
            throw new IllegalStateException("读取数据库配置失败", e);
        }
        return new DbConfig(
                required(properties, "db.url"),
                required(properties, "db.user"),
                required(properties, "db.password")
        );
    }

    private static String required(Properties properties, String key) {
        String value = properties.getProperty(key);
        if (value == null || value.isBlank()) {
            throw new IllegalStateException("缺少配置项：" + key);
        }
        return value.trim();
    }
}
