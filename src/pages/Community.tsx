// src/pages/Community.jsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Users, Award, CheckCircle, AlertTriangle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Community() {
  return (
    <div className="p-6 space-y-6">
      {/* Page Heading */}
      <h1 className="text-2xl font-bold">Community</h1>
      <p className="text-gray-600">Collaborative verification and insights</p>

      {/* Grid layout */}
      <div className="grid md:grid-cols-3 gap-6">
        
        {/* Verification Feed */}
        <Card className="col-span-2 shadow-md rounded-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-600" />
              Recent Verifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50">
              <span>“Breaking news about XYZ”</span>
              <span className="flex items-center text-green-600 text-sm">
                <CheckCircle className="w-4 h-4 mr-1" /> Verified True
              </span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50">
              <span>“Celebrity endorses product ABC”</span>
              <span className="flex items-center text-red-600 text-sm">
                <AlertTriangle className="w-4 h-4 mr-1" /> False Claim
              </span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50">
              <span>“Upcoming event details leaked”</span>
              <span className="flex items-center text-yellow-500 text-sm">
                <Clock className="w-4 h-4 mr-1" /> Needs Review
              </span>
            </div>
            <Button className="w-full mt-2">Contribute to Verification</Button>
          </CardContent>
        </Card>

        {/* Leaderboard */}
        <Card className="shadow-md rounded-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-500" />
              Top Contributors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between">
                <span>👤 User123 <span className="text-xs text-green-600">🏆 Expert</span></span>
                <span className="font-medium">150 pts</span>
              </li>
              <li className="flex justify-between">
                <span>👤 AnalystX <span className="text-xs text-blue-600">⭐ Trusted</span></span>
                <span className="font-medium">120 pts</span>
              </li>
              <li className="flex justify-between">
                <span>👤 Verifier99</span>
                <span className="font-medium">100 pts</span>
              </li>
            </ul>
            <p className="mt-4 text-gray-400 text-xs text-center">
              Earn points & badges by contributing!
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Discussions */}
      <Card className="shadow-md rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-green-600" />
            Community Discussions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
            <h3 className="font-medium">📰 How to detect fake news effectively?</h3>
            <p className="text-sm text-gray-500">12 replies • Last active 2h ago</p>
          </div>
          <div className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
            <h3 className="font-medium">🤖 AI vs Human verification: pros & cons</h3>
            <p className="text-sm text-gray-500">8 replies • Last active 5h ago</p>
          </div>
          <div className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
            <h3 className="font-medium">🔍 Best practices for source credibility scoring</h3>
            <p className="text-sm text-gray-500">5 replies • Last active 1d ago</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
