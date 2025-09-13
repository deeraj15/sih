import { Card, CardContent } from "@/components/ui/card";

export default function AboutUs() {
  return (
    <div className="p-6 max-w-md mx-auto">
      <Card>
        <CardContent className="p-6">
          <h2 className="text-2xl font-bold mb-2 text-foreground">About Us</h2>
          <p className="text-muted-foreground mb-4">
            Agro Sahayak is your smart farming companion, designed to empower farmers with instant advice, crop recommendations, pest detection, market prices, and weather forecasts. Our mission is to help you achieve better yields and make informed decisions for your farm.
          </p>
          <ul className="list-disc pl-5 text-muted-foreground mb-4">
            <li>AI-powered assistant for personalized farming advice</li>
            <li>Real-time market prices and trends for major crops</li>
            <li>Accurate weather forecasts for your location</li>
            <li>Easy-to-use crop and pest management tools</li>
          </ul>
          <p className="text-muted-foreground">
            Built with ❤️ for the farming community. For feedback or support, contact us at <a href="mailto:support@agrosahayak.com" className="text-primary underline">support@agrosahayak.com</a>.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
