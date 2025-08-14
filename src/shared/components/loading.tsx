import { Layout, Spin, Typography } from "antd";

const { Content } = Layout;
const { Text } = Typography;

interface LoadingProps {
  text?: string;
  size?: "small" | "default" | "large";
}

export const Loading: React.FC<LoadingProps> = ({
  text = "Загрузка...",
  size = "large",
}) => {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Content
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <Spin size={size} />
        <Text type="secondary">{text}</Text>
      </Content>
    </Layout>
  );
};
