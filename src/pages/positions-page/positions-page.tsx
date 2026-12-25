import { useState } from "react";

import { IdcardOutlined } from "@ant-design/icons";
import { Typography, Table, Space, Avatar, Alert, Button } from "antd";

import type { Position } from "@/shared/api/positions-api-service/positions-types";
import type { ColumnsType } from "antd/es/table";

import { usePositionsQuery } from "@/shared/api";

import { CatalogCards, catalogCardQuery } from "$shared/components/catalog-cards";
import { useMediaQuery } from "$shared/hooks/use-media-query";

const { Title } = Typography;

export const PositionsPage = () => {
  const { positions, isLoading, error, reload } = usePositionsQuery();

  const showCards = useMediaQuery(catalogCardQuery);
  const [page, setPage] = useState(1);
  const pageSize = 15;
  const pagination = { current: page, pageSize, responsive: true, onChange: setPage };

  const columns: ColumnsType<Position> = [
    {
      title: "Должность",
      dataIndex: "name",
      key: "name",
      render: (text: string) => (
        <Space>
          <Avatar icon={<IdcardOutlined />} />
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
      <Title level={2}>Должности</Title>
      {error && (
        <Alert
          type="error"
          showIcon
          message="Не удалось загрузить список должностей"
          action={<Button onClick={() => void reload()}>Повторить</Button>}
        />
      )}
      {showCards ? (
        <CatalogCards
          items={positions?.slice((page - 1) * pageSize, page * pageSize)
            .map((item) => ({ ...item, details: item.description || "—" }))}
          loading={isLoading}
          pagination={{ ...pagination, total: positions?.length ?? 0 }}
        />
      ) : (
        <Table
          dataSource={positions}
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

