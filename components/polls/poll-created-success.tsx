'use client'

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Copy, Share2 } from "lucide-react";

interface PollCreatedSuccessProps {
  pollId: string;
  pollTitle: string;
}

export default function PollCreatedSuccess({ pollId, pollTitle }: PollCreatedSuccessProps) {
  const [copied, setCopied] = useState(false);
  const pollUrl = `${window.location.origin}/polls/${pollId}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(pollUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const sharePoll = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: pollTitle,
          text: `Vote on my poll: ${pollTitle}`,
          url: pollUrl,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      copyToClipboard();
    }
  };

  return (
    <div className="mx-auto max-w-2xl p-6">
      <Card className="border-green-200 bg-green-50">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-6 w-6 text-green-600" />
          </div>
          <CardTitle className="text-green-800">Poll Created Successfully!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-center text-green-700">
            Your poll "{pollTitle}" has been created and is ready for voting.
          </p>
          
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Button 
                onClick={copyToClipboard}
                variant="outline" 
                size="sm"
                className="flex-1"
              >
                <Copy className="mr-2 h-4 w-4" />
                {copied ? "Copied!" : "Copy Link"}
              </Button>
              <Button 
                onClick={sharePoll}
                variant="outline" 
                size="sm"
                className="flex-1"
              >
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
            </div>
            
            <div className="rounded-md bg-white p-3 border">
              <p className="text-xs text-gray-500 mb-1">Poll URL:</p>
              <p className="text-sm font-mono text-gray-700 break-all">{pollUrl}</p>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button 
              onClick={() => window.location.href = `/polls/${pollId}`}
              className="flex-1"
            >
              View Poll
            </Button>
            <Button 
              onClick={() => window.location.href = '/polls/new'}
              variant="outline"
              className="flex-1"
            >
              Create Another Poll
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 