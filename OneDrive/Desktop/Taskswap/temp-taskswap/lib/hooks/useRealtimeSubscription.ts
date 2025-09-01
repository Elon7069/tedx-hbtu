import { useEffect, useState } from 'react';
import { supabaseAdmin } from '@/lib/supabase/server';
import { RealtimePostgresChangesPayload } from '@supabase/supabase-js';

type TableName = 'jobs' | 'proposals' | 'contracts' | 'payments' | 'messages' | 'reviews';

interface UseRealtimeSubscriptionOptions {
  table: TableName;
  filter?: string;
  event?: 'INSERT' | 'UPDATE' | 'DELETE' | '*';
  onInsert?: (payload: RealtimePostgresChangesPayload<any>) => void;
  onUpdate?: (payload: RealtimePostgresChangesPayload<any>) => void;
  onDelete?: (payload: RealtimePostgresChangesPayload<any>) => void;
}

export function useRealtimeSubscription({
  table,
  filter,
  event = '*',
  onInsert,
  onUpdate,
  onDelete,
}: UseRealtimeSubscriptionOptions) {
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    let channelName = `realtime-${table}`;
    if (filter) {
      channelName += `-${filter.replace(/[^a-zA-Z0-9]/g, '')}`;
    }

    const channel = supabaseAdmin
      .channel(channelName)
      .on(
        'postgres_changes',
        {
          event,
          schema: 'public',
          table,
          ...(filter && { filter }),
        },
        (payload) => {
          console.log(`Realtime ${payload.eventType} on ${table}:`, payload);
          
          switch (payload.eventType) {
            case 'INSERT':
              onInsert?.(payload);
              break;
            case 'UPDATE':
              onUpdate?.(payload);
              break;
            case 'DELETE':
              onDelete?.(payload);
              break;
          }
        }
      )
      .subscribe((status) => {
        console.log(`Subscription status for ${table}:`, status);
        setIsConnected(status === 'SUBSCRIBED');
      });

    return () => {
      supabaseAdmin.removeChannel(channel);
      setIsConnected(false);
    };
  }, [table, filter, event, onInsert, onUpdate, onDelete]);

  return { isConnected };
}

// Specific hooks for common use cases
export function useJobUpdates(jobId?: string) {
  const [job, setJob] = useState<any>(null);

  const { isConnected } = useRealtimeSubscription({
    table: 'jobs',
    filter: jobId ? `id=eq.${jobId}` : undefined,
    onUpdate: (payload) => {
      if (payload.new) {
        setJob(payload.new);
      }
    },
  });

  return { job, isConnected };
}

export function useProposalUpdates(jobId?: string, freelancerId?: string) {
  const [proposals, setProposals] = useState<any[]>([]);

  const { isConnected } = useRealtimeSubscription({
    table: 'proposals',
    filter: jobId ? `job_id=eq.${jobId}` : freelancerId ? `freelancer_id=eq.${freelancerId}` : undefined,
    onInsert: (payload) => {
      if (payload.new) {
        setProposals(prev => [...prev, payload.new]);
      }
    },
    onUpdate: (payload) => {
      if (payload.new) {
        setProposals(prev => 
          prev.map(proposal => 
            proposal.id === payload.new.id ? payload.new : proposal
          )
        );
      }
    },
    onDelete: (payload) => {
      if (payload.old) {
        setProposals(prev => 
          prev.filter(proposal => proposal.id !== payload.old.id)
        );
      }
    },
  });

  return { proposals, setProposals, isConnected };
}

export function useMessageUpdates(contractId: string) {
  const [messages, setMessages] = useState<any[]>([]);

  const { isConnected } = useRealtimeSubscription({
    table: 'messages',
    filter: `contract_id=eq.${contractId}`,
    onInsert: (payload) => {
      if (payload.new) {
        setMessages(prev => [...prev, payload.new]);
      }
    },
    onUpdate: (payload) => {
      if (payload.new) {
        setMessages(prev => 
          prev.map(message => 
            message.id === payload.new.id ? payload.new : message
          )
        );
      }
    },
  });

  return { messages, setMessages, isConnected };
}

export function usePaymentUpdates(contractId: string) {
  const [payments, setPayments] = useState<any[]>([]);

  const { isConnected } = useRealtimeSubscription({
    table: 'payments',
    filter: `contract_id=eq.${contractId}`,
    onInsert: (payload) => {
      if (payload.new) {
        setPayments(prev => [...prev, payload.new]);
      }
    },
    onUpdate: (payload) => {
      if (payload.new) {
        setPayments(prev => 
          prev.map(payment => 
            payment.id === payload.new.id ? payload.new : payment
          )
        );
      }
    },
  });

  return { payments, setPayments, isConnected };
}