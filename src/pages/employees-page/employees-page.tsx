import { useState } from "react";

import { UserOutlined } from "@ant-design/icons";
import { Typography, Table, Avatar, Space, Alert, Button } from "antd";

import type { User } from "@/shared/api/users-api-service/users-types";
import type { ColumnsType } from "antd/es/table";

import { CatalogCards, catalogCardQuery } from "$shared/components/catalog-cards";
import { useMediaQuery } from "$shared/hooks/use-media-query";

import {
  useDepartmentsQuery,
  usePositionsQuery,
  useUsersPageQuery,
} from "@/shared/api";

const { Title } = Typography;

export const EmployeesPage = () => {
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const showCards = useMediaQuery(catalogCardQuery);
  const { data, isLoading, error, reload } = useUsersPageQuery(page, pageSize);
  const { departments } = useDepartmentsQuery();
  const { positions } = usePositionsQuery();

  const departmentName = (id: string | number) =>
    departments?.find((item) => String(item.id) === String(id))?.name || id || "—";
  const positionName = (id: string | number) =>
    positions?.find((item) => String(item.id) === String(id))?.name || id || "—";
  const pagination = {
    current: page,
    pageSize,
    total: data?.total ?? 0,
    responsive: true,
    showSizeChanger: false,
    onChange: setPage,
  };

  const columns: ColumnsType<User> = [
    {
      title: "Сотрудник",
      dataIndex: "name",
      key: "name",
      render: (text: string) => (
        <Space>
          <Avatar icon={<UserOutlined />} />
          {text}
        </Space>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Департамент",
      dataIndex: "departmentId",
      key: "departmentId",
      render: departmentName,
    },
    {
      title: "Должность",
      dataIndex: "positionId",
      key: "positionId",
      render: positionName,
    },
  ];

  return (
    <div>
      <Title level={2}>Сотрудники</Title>
      {error && (
        <Alert
          type="error"
          showIcon
          message="Не удалось загрузить список сотрудников"
          action={<Button onClick={() => void reload()}>Повторить</Button>}
        />
      )}
      {showCards ? (
        <CatalogCards
          items={data?.users.map((user) => ({
            id: user.id,
            name: user.name,
            details: (
              <dl>
                <dt>Email</dt>
                <dd>{user.email}</dd>
                <dt>Департамент</dt>
                <dd>{departmentName(user.departmentId)}</dd>
                <dt>Должность</dt>
                <dd>{positionName(user.positionId)}</dd>
              </dl>
            ),
          }))}
          loading={isLoading}
          pagination={pagination}
        />
      ) : (
        <Table
          dataSource={data?.users}
          columns={columns}
          rowKey="id"
          loading={isLoading}
          scroll={{ x: "max-content" }}
          pagination={pagination}
        />
      )}
    </div>
  );
};
