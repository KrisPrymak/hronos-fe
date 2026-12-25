import type { ReactNode } from "react";

import { Card, Empty, Pagination, Spin } from "antd";

import styles from "./catalog-cards.module.scss";

import type { PaginationProps } from "antd";

export const catalogCardQuery =
  "(width < 576px), (pointer: coarse) and (height <= 480px) and (width < 992px)";

interface CatalogCardsProps {
  items?: { id: number | string; name: string; details: ReactNode }[];
  loading: boolean;
  pagination: PaginationProps;
}

export function CatalogCards({ items, loading, pagination }: CatalogCardsProps) {
  return (
    <Spin spinning={loading}>
      {items?.length ? (
        <ul className={styles.cards}>
          {items.map(({ id, name, details }) => (
            <li key={id}>
              <Card size="small">
                <details>
                  <summary className={styles.summary}>{name}</summary>
                  <div className={styles.details}>{details}</div>
                </details>
              </Card>
            </li>
          ))}
        </ul>
      ) : !loading && <Empty description="Нет данных" />}
      <Pagination {...pagination} size="small" hideOnSinglePage />
    </Spin>
  );
}
