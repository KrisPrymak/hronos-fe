import { Typography, List, Card } from "antd";

import styles from "./home-page.module.scss";

const { Title, Text } = Typography;

export const HomePage = () => {
  const generalFeatures = [
    "Посмотреть всех сотрудников",
    "Посмотреть все проекты",
    "Узнать актуальный производственный календарь",
    "Актуализировать свое рабочее время",
    "Посмотреть личные данные в кабинете",
  ];

  const adminFeatures = ["Выгрузить интересующие отчеты"];

  const superAdminFeatures = [
    "Добавить/уволить сотрудника",
    "Создать/удалить проект",
  ];

  return (
    <Card className={styles.homePage}>
      <Title level={1} className={styles.welcomeTitle}>
        Добро пожаловать в портал учета рабочего времени Хронос
      </Title>

      <div className={styles.featuresSection}>
        <Text className={styles.sectionHeader} strong>
          Здесь вы можете:
        </Text>
        <List
          className={styles.featuresList}
          dataSource={generalFeatures}
          renderItem={(item) => (
            <List.Item className={styles.featureItem}>
              <Text>- {item}</Text>
            </List.Item>
          )}
        />

        <Text className={styles.roleHeader} strong>
          Если вы администратор, также:
        </Text>
        <List
          className={styles.featuresList}
          dataSource={adminFeatures}
          renderItem={(item) => (
            <List.Item className={styles.featureItem}>
              <Text>- {item}</Text>
            </List.Item>
          )}
        />

        <Text className={styles.roleHeader} strong>
          Если вы супер-админ, также:
        </Text>
        <List
          className={styles.featuresList}
          dataSource={superAdminFeatures}
          renderItem={(item) => (
            <List.Item className={styles.featureItem}>
              <Text>- {item}</Text>
            </List.Item>
          )}
        />
      </div>
    </Card>
  );
};
