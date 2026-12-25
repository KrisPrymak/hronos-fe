import { useState } from "react";

import { ApartmentOutlined } from "@ant-design/icons";
import { Typography, Table, Space, Avatar, Alert, Button } from "antd";

import type { Department } from "@/shared/api/departments-api-service/departments-types";
import type { ColumnsType } from "antd/es/table";

import { useDepartmentsQuery } from "$shared/api";

import { CatalogCards, catalogCardQuery } from "$shared/components/catalog-cards";
import { useMediaQuery } from "$shared/hooks/use-media-query";

const { Title } = Typography;

export const DepartmentsPage = () => {
  const { departments, isLoading, error, reload } = useDepartmentsQuery();

  const showCards = useMediaQuery(catalogCardQuery);
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const pagination = { current: page, pageSize, responsive: true, onChange: setPage };

  const columns: ColumnsType<Department> = [
    {
      title: "Департамент",
      dataIndex: "name",
      key: "name",
      render: (text: string) => (
        <Space>
          <Avatar icon={<ApartmentOutlined />} />
          {text}
        </Space>
      ),
    },
    {
      title: "Описание",
      dataIndex: "description",
      key: "description",
      render: (description: string) => description || "—",
    },
  ];

  return (
    <div>
      <Title level={2}>Департаменты</Title>
      {error && (
        <Alert
          type="error"
          showIcon
          message="Не удалось загрузить список департаментов"
          action={<Button onClick={() => void reload()}>Повторить</Button>}
        />
      )}
      {showCards ? (
        <CatalogCards
          items={departments?.slice((page - 1) * pageSize, page * pageSize)
            .map((item) => ({ ...item, details: item.description || "—" }))}
          loading={isLoading}
          pagination={{ ...pagination, total: departments?.length ?? 0 }}
        />
      ) : (
        <Table
          dataSource={departments}
          columns={columns}
          rowKey="id"
          loading={isLoading}
          pagination={pagination}
          scroll={{ x: "max-content" }}
        />
      )}
    </div>
  );
};
