import '@servicenow/sdk/global';
import { UiPage } from '@servicenow/sdk/core';
import pokerPage from '../../client/index.html';

export const plan_poker_page = UiPage({
  $id: Now.ID['plan_poker_page'],
  endpoint: 'x_902080_plan_pokr_poker.do',
  description: 'Plan Poker - Agile Estimation Tool with Real-time Collaboration',
  category: 'general',
  html: pokerPage,
  direct: true
});