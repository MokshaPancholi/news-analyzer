import { useState } from "react";
import { FileText, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface TextInputSectionProps {
  onTextSubmit: (text: string) => void;
  isLoading?: boolean;
}

const TextInputSection = ({ onTextSubmit, isLoading = false }: TextInputSectionProps) => {
  const [text, setText] = useState("");
  const { toast } = useToast();

  const handleSubmit = () => {
    if (!text.trim()) {
      toast({
        title: "No text provided",
        description: "Please enter some news text to analyze.",
        variant: "destructive",
      });
      return;
    }

    if (text.trim().length < 10) {
      toast({
        title: "Text too short",
        description: "Please provide at least 10 characters of text for analysis.",
        variant: "destructive",
      });
      return;
    }

    onTextSubmit(text.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSubmit();
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-card to-accent/5 border hover:shadow-lg transition-all duration-300">
      <div className="text-center mb-4">
        <div className="w-16 h-16 mx-auto bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mb-4">
          <FileText className="w-8 h-8 text-accent-foreground" />
        </div>
        <h3 className="text-xl font-semibold mb-2">Analyze News Text</h3>
        <p className="text-muted-foreground">Paste or type news content to check if it's real or fake</p>
      </div>

      <div className="space-y-4">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter news article text here... (Ctrl+Enter or Cmd+Enter to analyze)"
          className="min-h-[120px] resize-none border-2 focus:border-primary/50 transition-colors"
          disabled={isLoading}
        />
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">
            {text.length} characters
          </span>
          <Button
            onClick={handleSubmit}
            disabled={isLoading || !text.trim()}
            className="bg-gradient-to-r from-accent to-primary hover:opacity-90 disabled:opacity-50"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-accent-foreground border-t-transparent rounded-full animate-spin mr-2" />
            ) : (
              <Send className="w-4 h-4 mr-2" />
            )}
            {isLoading ? "Analyzing..." : "Analyze Text"}
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default TextInputSection;