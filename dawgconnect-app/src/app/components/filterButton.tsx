"use client";

import { useState } from "react";
import { topics } from "@app/lib/postUtilities";

type FilterButtonProps = {
	selectedTopics: string[];
	onSelectedTopicsChange: (selectedTopics: string[]) => void;
};

export default function FilterButton({
	selectedTopics,
	onSelectedTopicsChange,
}: FilterButtonProps) {
	const [isOpen, setIsOpen] = useState(false);

	const toggleTopic = (topic: string) => {
		onSelectedTopicsChange(
			selectedTopics.includes(topic)
				? selectedTopics.filter((item) => item !== topic)
				: [...selectedTopics, topic],
		);
	};

	return (
		<div className="relative inline-block">
			<button
				type="button"
				
				onClick={() => setIsOpen((open) => !open)}
                className="rounded-lg px-3 py-2 font-medium text-stone-700 bg-white hover:bg-stone-200 border border-stone-300"
			>
				Filter Topics{selectedTopics.length > 0 && ` (${selectedTopics.length})`}
			</button>

			{isOpen && (
				<div className="absolute right-0 z-10 mt-2 max-h-64 w-56 overflow-y-auto rounded-md border border-gray-200 bg-white p-3 shadow-lg">
					<fieldset>
						<legend className="flex w-full items-center justify-between mb-2 text-base font-semibold text-gray-900">
							Topics
                            <button
                                type="button"
                                onClick={() => onSelectedTopicsChange([])} 
                                className="rounded-lg px-3 py-2 font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 transition focus:outline-none focus:ring-2 focus:ring-[#ba0c2f]/40 focus:ring-offset-2 text-sm"
                            >
                                Clear All
                            </button>
						</legend>
						<div className="space-y-2">
							{topics.map((topic) => (
								<label
									key={topic}
									className="flex cursor-pointer items-center gap-2 text-sm text-gray-700"
								>
									<input
										type="checkbox"
										checked={selectedTopics.includes(topic)}
										onChange={() => toggleTopic(topic)}
										className="rounded border-gray-300"
									/>
									<span>{topic}</span>
								</label>
							))}
						</div>
					</fieldset>
				</div>
			)}
		</div>
	);
}
