# 山区设备站点联调设备资料

TCP 样机使用 JSON 行，连接角色在最初一行发送 {"kind":"hello","node":"<节点>","boot":"<启动标识>"}。MQTT 使用 MQTT 3.1.1 和 QoS 1，终端 clientId 在同一现场保持稳定。站点订阅 depot/<节点>/out，终端订阅 depot/<节点>/in。消息体为一个 JSON 对象，首次连入与重新开机都可用 kind=hello 公布当前 boot。持续会话把 CONNECT 报文的 Clean Session 设为 false。局域网演练使用合成流量。
两种协议的业务请求包含 req、op 和 args，出站业务回报包含 req、boot 和阶段 queued 或 applied。传输重送可保留旧 boot。应用 ACK 来自设备消息。MQTT broker 的 PUBACK 与 TCP 写入成功属于各自的传输事实。
uplink 与 downlink 方向分别设置带宽、延迟和是否连通。每条链路的消息可等待或按场景设为失联时丢弃，链接清单给出旧包重送能力。脚本声明一项就绪条件满足后才让操作发生，条件使用具体消息或前一步的完成。时间边界以闭区间表示，延迟和启动超时以毫秒计。外部进程把观察到的帧按操作系统时钟产出。样机程序可以由用户自行指定。样本事实不包含演练结果。
