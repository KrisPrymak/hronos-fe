import { LockOutlined } from "@ant-design/icons";
import { Card, Typography } from "antd";

const { Title, Text } = Typography;

export const AccessDenied = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "60vh",
        padding: "24px",
      }}
    >
      <Card
        style={{
          textAlign: "center",
          maxWidth: "500px",
          width: "100%",
        }}
      >
        <LockOutlined
          style={{
            fontSize: "64px",
            color: "var(--error-color)",
            marginBottom: "24px",
          }}
        />
        <Title level={3}>Доступ ограничен</Title>
        <Text type="secondary" style={{ fontSize: "16px" }}>
          Извините, вам не хватает прав для доступа к этому разделу.
          <br />
          Попросите администратора повысить вам роль.
        </Text>
      </Card>
    </div>
  );
};

