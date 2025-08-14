import {
  ClockCircleOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
} from "@ant-design/icons";
import { Typography, Card, Button, Space, Timeline, Statistic } from "antd";

import styles from "./work-time-page.module.scss";

const { Title, Text } = Typography;

export const WorkTimePage = () => {
  return (
    <div>
      <Title level={2}>Мое рабочее время</Title>

      <Card className={styles.container}>
        <div className={styles.timeCard}>
          <div>
            <Statistic
              title="Сегодня отработано"
              value="7:45"
              prefix={<ClockCircleOutlined />}
            />
          </div>
          <Space>
            <Button type="primary" icon={<PlayCircleOutlined />}>
              Начать рабочий день
            </Button>
            <Button icon={<PauseCircleOutlined />}>Перерыв</Button>
          </Space>
        </div>
      </Card>

      <Card title="История рабочего времени">
        <Timeline>
          <Timeline.Item color="green">
            <Text strong>09:00</Text> - Начало рабочего дня
          </Timeline.Item>
          <Timeline.Item color="blue">
            <Text strong>12:30</Text> - Обеденный перерыв
          </Timeline.Item>
          <Timeline.Item color="blue">
            <Text strong>13:30</Text> - Возвращение с обеда
          </Timeline.Item>
          <Timeline.Item>
            <Text strong>16:45</Text> - Текущее время
          </Timeline.Item>
        </Timeline>
      </Card>
    </div>
  );
};
