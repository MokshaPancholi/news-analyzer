import { useState } from "react";
import Navigation from "@/components/Navigation";
import UploadSection from "@/components/UploadSection";
import TextInputSection from "@/components/TextInputSection";
import ResultsSection from "@/components/ResultsSection";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [result, setResult] = useState<{
    prediction: "Real" | "Fake";
    confidence: number;
    text?: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  // Mock API call - will be replaced with actual Django API later
  const simulateAnalysis = async (text: string): Promise<{ prediction: "Real" | "Fake"; confidence: number }> => {
    // Simple mock logic based on certain keywords
    const fakeKeywords = ["breaking", "shocking", "unbelievable", "doctors hate", "this one trick"];
    const realKeywords = ["according to", "research shows", "study finds", "reported by", "official"];
    
    const lowerText = text.toLowerCase();
    let fakeScore = 0;
    let realScore = 0;
    
    fakeKeywords.forEach(keyword => {
      if (lowerText.includes(keyword)) fakeScore += 0.2;
    });
    
    realKeywords.forEach(keyword => {
      if (lowerText.includes(keyword)) realScore += 0.2;
    });
    
    // Add some randomness and base probability
    const randomFactor = Math.random() * 0.4;
    const finalFakeScore = Math.min(0.9, Math.max(0.1, fakeScore + randomFactor));
    
    return {
      prediction: finalFakeScore > 0.5 ? "Fake" : "Real",
      confidence: finalFakeScore > 0.5 ? finalFakeScore : 1 - finalFakeScore
    };
  };

  const handleFileUpload = async (file: File) => {
    setIsLoading(true);
    try {
      // Mock processing for CSV file
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setResult({
        prediction: "Fake",
        confidence: 0.76,
        text: `Analysis complete for ${file.name}. Processed ${Math.floor(Math.random() * 500 + 100)} articles.`
      });
      
      toast({
        title: "CSV Analysis Complete",
        description: `Successfully analyzed ${file.name}`,
      });
    } catch (error) {
      toast({
        title: "Analysis failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleTextSubmit = async (text: string) => {
    setIsLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const analysis = await simulateAnalysis(text);
      
      setResult({
        ...analysis,
        text: text.length > 100 ? text.substring(0, 100) + "..." : text
      });
      
      toast({
        title: "Analysis Complete",
        description: `The text appears to be ${analysis.prediction.toLowerCase()} with ${Math.round(analysis.confidence * 100)}% confidence.`,
      });
    } catch (error) {
      toast({
        title: "Analysis failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mb-6 shadow-lg">
            <div className="text-2xl font-bold text-primary-foreground">🛡️</div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            TruthGuard AI
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Advanced AI-powered fake news detection. Upload datasets or analyze individual articles 
            to verify news authenticity with confidence scores.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <UploadSection onFileSelect={handleFileUpload} />
          <TextInputSection onTextSubmit={handleTextSubmit} isLoading={isLoading} />
        </div>

        {/* Results Section */}
        <div className="max-w-2xl mx-auto">
          <ResultsSection result={result} />
        </div>

        {/* Info Section */}
        <div className="mt-16 text-center">
          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg bg-card/50 border">
              <div className="w-12 h-12 mx-auto bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="font-semibold mb-2">AI-Powered Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Our advanced machine learning models analyze text patterns, sources, and linguistic markers to detect fake news.
              </p>
            </div>
            
            <div className="p-6 rounded-lg bg-card/50 border">
              <div className="w-12 h-12 mx-auto bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="font-semibold mb-2">Confidence Scoring</h3>
              <p className="text-sm text-muted-foreground">
                Get detailed confidence scores showing the likelihood of content being real or fake news.
              </p>
            </div>
            
            <div className="p-6 rounded-lg bg-card/50 border">
              <div className="w-12 h-12 mx-auto bg-success/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="font-semibold mb-2">Instant Results</h3>
              <p className="text-sm text-muted-foreground">
                Process individual articles or entire datasets quickly with real-time analysis results.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
