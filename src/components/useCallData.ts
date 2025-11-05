import { useState, useEffect } from 'react';

import type { Call } from '../../types';

const API_ENDPOINT = '/api/call-logs';

export const useCallData = () => {
  const [calls, setCalls] = useState<Call[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000);

        const response = await fetch(API_ENDPOINT, {
          method: 'GET',
          headers: { 
            Accept: 'application/json',
          },
          signal: controller.signal,
          cache: 'no-store',
        });
        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`API request failed with status: ${response.status}`);
        }

        const contentType = response.headers.get('content-type') || '';
        if (!contentType.toLowerCase().includes('application/json')) {
          const textBody = await response.text();
          throw new Error(
            `Unexpected content-type: ${contentType}. Body starts with: ${textBody.slice(0, 200)}`
          );
        }

        let data: any;
        try {
          data = await response.json();
        } catch (parseErr: any) {
          const textBody = await response.text().catch(() => '');
          throw new Error(
            `Failed to parse JSON. ${parseErr?.message || 'Unknown error'}. Body starts with: ${textBody.slice(0, 200)}`
          );
        }
        
        const rows: any[] = Array.isArray(data)
          ? data
          : data && typeof data === 'object'
          ? [data]
          : [];

        const formattedData: Call[] = rows.map((row: any) => ({
          id: row.call_id || `call_${Math.random().toString(36).substr(2, 9)}`,
          timestamp: new Date(row.timestamp).toLocaleString(),
          intent: row.customer_intent || 'N/A',
          outcome: row.outcome || 'Unresolved',
          csat: row.csat_rating ? `${row.csat_rating}/5` : 'N/A',
          duration: 'N/A', // Placeholder
          summary: {
            intent: row.customer_intent || '',
            action: row.action_taken || '',
            outcome: row.outcome || '',
          },
          evaluation: {
            is_successful: String(row.is_successful).toLowerCase() === 'true',
            success_score: parseInt(row.success_score, 10) || 0,
            reasoning: row.reasoning || '',
          },
          transcript: row.transcript || 'Transcript not available.' // Placeholder
        }));

        setCalls(formattedData.reverse());
      } catch (e: any) {
        setError(e.message);
        console.error("Failed to fetch call data:", e);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 30000); // Poll every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return { calls, loading, error };
};
