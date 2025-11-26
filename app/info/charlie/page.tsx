import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import {
  
  Badge,
  
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Image from "next/image";
import React from "react";

const page = () => {
  const lostDog = {
    id: 1,
    name: "Charlie",
    breed: "Golden Retriever",
    age: 3,
    weight: "65 lbs",
    gender: "Female",
    color: "Golden",
    image: "/golden.jpg",
    description:
      "Luna is a friendly golden retriever who responds to her name. She was wearing a red collar with a bone-shaped tag when she went missing. Luna is very social and may approach strangers. She loves treats and is food motivated. Please do not chase her if you see her - call immediately instead.",
    lastSeen: {
      date: "December 15, 2024",
      time: "6:30 PM",
      location: "Golden Gate Park, near the playground",
      details: "She slipped out of her collar while playing fetch",
    },
    owner: {
      name: "Dharma",
      email: "dharma777@gmail.com",
      phone: "+91 8470389320",
      emergencyPhone: "+91 8470389450",
      location: "Bengaluru, KA",
      avatar: "/woman-profile.png",
    },
    reward: "$500",
    microchipped: true,
    specialMarks: [
      "Small scar on left ear",
      "White patch on chest",
      "Pink nose",
    ],
    temperament: "Friendly, may approach strangers",
    medicalNeeds: "Takes daily medication for allergies",
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Dog Image and Reward */}
            <div className="space-y-6">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-900">
                <Image
                  src={lostDog.image || "/placeholder.svg"}
                  alt={lostDog.name}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Dog Details */}
            <div className="space-y-6">
              <Card className="bg-gray-900/50 border-gray-800">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4 text-lg text-white">
                    Dog Information
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-400">Breed</p>
                      <p className="font-semibold text-white">
                        {lostDog.breed}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Age</p>
                      <p className="font-semibold text-white">
                        {lostDog.age} years old
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Weight</p>
                      <p className="font-semibold text-white">
                        {lostDog.weight}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Gender</p>
                      <p className="font-semibold text-white">
                        {lostDog.gender}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Color</p>
                      <p className="font-semibold text-white">
                        {lostDog.color}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Microchipped</p>
                      <p className="font-semibold text-green-400">Yes</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-gray-800">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4 text-lg text-white">
                    Identifying Features
                  </h3>
                  <div className="space-y-3">
                    {lostDog.specialMarks.map((mark, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-gray-300">{mark}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-800">
                    <p className="text-sm text-gray-400">Temperament</p>
                    <p className="font-semibold text-white">
                      {lostDog.temperament}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Description */}
          <Card className="mt-8 bg-gray-900/50 border-gray-800">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4 text-lg text-white">
                Important Information
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                {lostDog.description}
              </p>
              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
                <p className="text-sm font-semibold text-yellow-400 mb-1">
                  Medical Alert:
                </p>
                <p className="text-sm text-gray-300">{lostDog.medicalNeeds}</p>
              </div>
            </CardContent>
          </Card>

          {/* Owner Contact Information */}
          <Card className="mt-8 bg-gray-900/50 border-gray-800">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4 text-lg text-white">
                Contact Information
              </h3>
              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage
                    src={lostDog.owner.avatar || "/placeholder.svg"}
                    alt={lostDog.owner.name}
                  />
                  <AvatarFallback className="bg-gray-800 text-white">
                    {lostDog.owner.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h4 className="font-semibold text-lg text-white">
                    {lostDog.owner.name}
                  </h4>
                  <p className="text-sm text-gray-400 mb-4">Dog Owner</p>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-green-400" />
                      <span className="font-semibold text-green-400">
                        {lostDog.owner.phone}
                      </span>
                      <Badge className="text-xs border-gray-700 text-gray-300">
                        Primary
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-300">
                        {lostDog.owner.emergencyPhone}
                      </span>
                      <Badge className="text-xs border-gray-700 text-gray-300">
                        Emergency
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-300">
                        {lostDog.owner.email}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-300">
                        {lostDog.owner.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
          
    </div>
  );
};

export default page;
