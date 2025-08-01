import React from "react";
import {Star} from "lucide-react";

import feedBackSData from "../JS/Data.js/";

export default function FeedBacks() {
    return (
        <section className="min-h-[60vh] py-12">
            <div className="px-4 sm:px-12 flex flex-col">
                <h2 className="text-3xl text-gray-800 font-bold sm:text-5xl mb-8">Customers Feedbacks</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {feedBackSData.map((feedback) => (
                        <div key={feedback.id} className="bg-gray-100 p-6 runded-2xl shadow-lg mt-4 mb-4 rounded-3xl">
                            <h3 className="text-xl font-semibold">{feedback.name}</h3>
                            <div className="mt-4 flex flex-col gap-4">
                                <span className="text-yellow-500 text-sm flex items-center mb-2">
                                    {feedback.rating > 0 ? <Star className="w-4 h-4" /> : ""}
                                    {feedback.rating > 1 ? <Star className="w-4 h-4" /> : ""}
                                    {feedback.rating > 2 ? <Star className="w-4 h-4" /> : ""}
                                    {feedback.rating > 3 ? <Star className="w-4 h-4" /> : ""}
                                    {feedback.rating > 4 ? <Star className="w-4 h-4" /> : ""}
                                    <span className="text-yellow-500 ml-2">{feedback.rating}</span>
                                </span>
                                <p className="text-gray-600">{feedback.feedback}</p>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-500">{feedback.date}</span>
                                    <span className="text-gray-500">{feedback.location}</span>
                                </div>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    {feedback.tags.map((tag) => (
                                        <span key={tag} className="text-green-700 bg-green-100 border border-green-700 px-3 py-1 rounded-full text-xs font-medium shadow-sm">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}