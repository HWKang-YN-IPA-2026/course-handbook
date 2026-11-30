#!/bin/bash
set -euo pipefail

profile_file="/Users/khw/.zprofile"
start_marker="# >>> 编程能力提升课程环境 >>>"
end_marker="# <<< 编程能力提升课程环境 <<<"

if [[ ! -x /opt/homebrew/bin/brew ]]; then
  echo "错误：未发现 /opt/homebrew/bin/brew。" >&2
  exit 1
fi

echo "注册JDK 21，便于macOS和IntelliJ IDEA自动发现……"
sudo /bin/mkdir -p /Library/Java/JavaVirtualMachines
sudo /bin/ln -sfn \
  /opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk \
  /Library/Java/JavaVirtualMachines/openjdk-21.jdk

if [[ -f "$profile_file" ]] && /usr/bin/grep -F "$start_marker" "$profile_file" >/dev/null; then
  echo "课程环境配置已经存在，不重复写入。"
else
  {
    echo
    echo "$start_marker"
    echo 'eval "$(/opt/homebrew/bin/brew shellenv)"'
    echo 'export JAVA_HOME="/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home"'
    echo 'export PATH="/opt/homebrew/opt/openjdk@21/bin:/opt/homebrew/opt/mysql@8.4/bin:$PATH"'
    echo "$end_marker"
  } >> "$profile_file"
  echo "已写入 $profile_file"
fi

eval "$(/opt/homebrew/bin/brew shellenv)"
export JAVA_HOME="/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home"
export PATH="/opt/homebrew/opt/openjdk@21/bin:/opt/homebrew/opt/mysql@8.4/bin:$PATH"

echo
echo "当前环境："
echo "brew: $(command -v brew)"
echo "java: $(command -v java)"
echo "javac: $(command -v javac)"
echo "mvn: $(command -v mvn)"
echo "mysql: $(command -v mysql)"
echo "git: $(command -v git)"
echo "gh: $(command -v gh)"
echo

java -version
javac -version
mvn -version
mysql --version
git --version
gh --version

echo
echo "配置完成。请关闭并重新打开终端。"
