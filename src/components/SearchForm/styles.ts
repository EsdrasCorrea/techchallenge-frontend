'use client';
import breakpointsMedia from '@/utils/breakpointsMedia';
import styled, { css } from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.medium};
  margin-bottom: ${({ theme }) => theme.spacing.xxlarge};

  ${breakpointsMedia({
    xs: css`
      margin-bottom: ${({ theme }) => theme.spacing.medium};
    `,
    
  })}
`;