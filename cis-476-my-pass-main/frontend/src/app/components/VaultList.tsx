import { useEffect, useState } from 'react';
import styled from '@emotion/styled';

const VaultContainer = styled.div`
  max-width: 800px;
  margin: 2rem 0;
`;

const VaultItem = styled.div`
  background: #f5f5f5;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
`;

const ItemHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

const ItemName = styled.h3`
  margin: 0;
  color: #1976d2;
  font-size: 1.1rem;
`;

const ItemType = styled.span`
  background: #1976d2;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  text-transform: uppercase;
`;

const ItemDetails = styled.div`
  display: grid;
  gap: 0.5rem;
  margin-top: 0.75rem;
  font-size: 0.9rem;
  color: #666;
`;

const DetailRow = styled.div`
  display: flex;
  gap: 0.5rem;

  strong {
    min-width: 120px;
    color: #333;
  }
`;

const LoadingMessage = styled.p`
  text-align: center;
  color: #666;
  font-style: italic;
`;

const ErrorMessage = styled.p`
  color: #d32f2f;
  background: #ffebee;
  padding: 1rem;
  border-radius: 4px;
  border-left: 4px solid #d32f2f;
`;

interface VaultItemData {
  id: string;
  type: string;
  name: string;
  username?: string;
  password?: string;
  url?: string;
  cardNumber?: string;
  cardholderName?: string;
  expirationDate?: string;
  cvv?: string;
  note?: string;
  createdAt: string;
  updatedAt: string;
}

export const VaultList = () => {
  const [items, setItems] = useState<VaultItemData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('http://localhost:3000/vault');
        if (!res.ok) {
          throw new Error('Failed to fetch vault items');
        }
        const data = await res.json();

        setItems(data.data);
        setLoading(false);
      } catch (err) {
        setError((err as Error).message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <LoadingMessage>Loading vault items...</LoadingMessage>;
  }

  if (error) {
    return <ErrorMessage>Error: {error}</ErrorMessage>;
  }

  const renderItemDetails = (item: VaultItemData) => {
    switch (item.type) {
      case 'login':
        return (
          <>
            <DetailRow>
              <strong>Username:</strong>
              <span>{item.username}</span>
            </DetailRow>
            <DetailRow>
              <strong>Password:</strong>
              <span>{item.password}</span>
            </DetailRow>
            <DetailRow>
              <strong>URL:</strong>
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                {item.url}
              </a>
            </DetailRow>
          </>
        );
      case 'credit_card':
        return (
          <>
            <DetailRow>
              <strong>Card Number:</strong>
              <span>{item.cardNumber}</span>
            </DetailRow>
            <DetailRow>
              <strong>Cardholder:</strong>
              <span>{item.cardholderName}</span>
            </DetailRow>
            <DetailRow>
              <strong>Expiration:</strong>
              <span>{item.expirationDate}</span>
            </DetailRow>
            <DetailRow>
              <strong>CVV:</strong>
              <span>{item.cvv}</span>
            </DetailRow>
          </>
        );
      case 'secure_note':
        return (
          <DetailRow>
            <strong>Note:</strong>
            <span>{item.note}</span>
          </DetailRow>
        );
      default:
        return null;
    }
  };

  return (
    <VaultContainer>
      <h2>Your Vault ({items.length} items)</h2>
      {items.map((item) => (
        <VaultItem key={item.id}>
          <ItemHeader>
            <ItemName>{item.name}</ItemName>
            <ItemType>{item.type.replace('_', ' ')}</ItemType>
          </ItemHeader>
          <ItemDetails>{renderItemDetails(item)}</ItemDetails>
        </VaultItem>
      ))}
    </VaultContainer>
  );
};
