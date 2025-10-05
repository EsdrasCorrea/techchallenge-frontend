'use client';
import breakpointsMedia from '@/utils/breakpointsMedia';
import styled, { css } from 'styled-components';

export const SpinnerWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.xxlarge} 0;
`;

export const AuthRequiredWrapper = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xxlarge} 0;
`;

export const Table = styled.table`
  width: 100%;
  margin-top: ${({ theme }) => theme.spacing.large};
  border-collapse: collapse;

  th,
  td {
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    padding: ${({ theme }) => theme.spacing.medium};
    text-align: left;
    vertical-align: middle;
  }

  th {
    font-size: ${({ theme }) => theme.fontSizes.small};
    text-transform: uppercase;
  }
`;

export const Actions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.small};
`;

export const PostTitle = styled.div`
  font-weight: 600;
  margin-bottom: ${({ theme }) => theme.spacing.xsmall};
`;

export const LoginButtonWrapper = styled.div`
  margin-top: ${({ theme }) => theme.spacing.large};
`;

export const Intro = styled.section`
  text-align: center;
  padding: ${({ theme }) => `${theme.spacing.xxlarge} 0`};
`;

export const SearchRow = styled.div`
  margin: ${({ theme }) => theme.spacing.medium} 0
    ${({ theme }) => theme.spacing.large};
`;

export const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.large};

  ${breakpointsMedia({    
    xs: css`
      flex-direction: column;
    `,
    md: css`
      flex-direction: row;
    `
  })}
`;

// NOVOS WRAPPERS: controlam o que aparece em cada breakpoint
export const TableOnly = styled.div`
  display: none;

  ${breakpointsMedia({
    md: css`
      display: block; /* desktop/tablet médio pra cima */
    `,
  })}
`;

// LISTA (mobile) – mantém como está
export const ListOnly = styled.div`
  display: block;

  ${breakpointsMedia({
    md: css`
      display: none;
    `,
  })}

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.medium};
  }

  li {
    background: ${({ theme }) => theme.colors.backgroundCard ?? '#fff'};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radii.default};
    padding: ${({ theme }) => theme.spacing.medium};
    box-shadow: ${({ theme }) => theme.shadows.default};
  }
`;

// Header da lista AGORA EM FLEX (sem avatar)
export const ListHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between; /* título/meta à esquerda, tag à direita */
  gap: ${({ theme }) => theme.spacing.small};
  margin-bottom: ${({ theme }) => theme.spacing.xsmall};

  .title-meta {
    display: flex;
    flex-direction: column;
    min-width: 0; /* permite ellipsis no título */
  }
`;

// (se você tinha Avatar, pode remover o componente inteiro)


// Ações na lista (mesmas actions da tabela, mas com respiro)
export const ListActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xsmall};
  margin-top: ${({ theme }) => theme.spacing.xsmall};
`;

// Prévia do conteúdo com clamp (substitui substring rígido)
export const Snippet = styled.p`
  margin: ${({ theme }) => `${theme.spacing.xsmall} 0 ${theme.spacing.small}`};
  color: ${({ theme }) => theme.colors.secondary};
  font-size: ${({ theme }) => theme.fontSizes.medium};

  display: -webkit-box;
  -webkit-line-clamp: 2;       /* 2 linhas no mobile */
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

// Metadados (autor, data, etc.)
export const Meta = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.small};
  color: ${({ theme }) => theme.colors.textMuted ?? theme.colors.secondary};
`;

