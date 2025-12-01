import {
    Droplet,
    FileText,
    ShieldCheck,
    Users,
    Home,
    Trash,
    Clock,
    Wrench,
    BookText,
    Phone,
    Lock,
    Lightbulb,
    HelpCircle,
    type LucideIcon
} from 'lucide-react';

export interface EducationCardData {
    title: string;
    purpose: string;
    points: string[];
    tip: string;
    icon: LucideIcon;
}

export const educationCards: EducationCardData[] = [
    {
        title: "Water Conservation Basics",
        purpose: "Learn how to save water every day.",
        points: [
            "Turn off the tap while brushing your teeth.",
            "Fix leaking taps and pipes immediately.",
            "Use a bucket instead of a hose to wash vehicles.",
            "Water plants in the cool evening hours."
        ],
        tip: "A small leak can waste hundreds of liters per month. Be a leak detective!",
        icon: Droplet,
    },
    {
        title: "How to Report a Problem",
        purpose: "Quickly report issues using the app.",
        points: [
            "Go to the 'Issues' section.",
            "Tap 'Raise New Issue'.",
            "Select the issue type, add details, and upload a photo.",
            "Confirm the location and submit."
        ],
        tip: "A clear photo and good description help the Panchayat fix the problem faster.",
        icon: FileText,
    },
    {
        title: "After You Report an Issue",
        purpose: "Understand what happens to your report.",
        points: [
            "The Gram Panchayat receives your report.",
            "They review and assign it to an operator.",
            "The operator visits the site to fix the issue.",
            "You can track the status in the 'Issues' section."
        ],
        tip: "You will get a notification when the issue status changes.",
        icon: ShieldCheck,
    },
    {
        title: "Maintain Your Water Tank",
        purpose: "Keep your household water storage clean and safe.",
        points: [
            "Clean your overhead tank at least once every 6 months.",
            "Ensure the tank lid is always tightly closed.",
            "Check for cracks or leaks regularly.",
            "Do not allow animals or birds near the tank."
        ],
        tip: "Clean tanks mean healthier water for your family.",
        icon: Home,
    },
    {
        title: "Understanding Water Levels",
        purpose: "Know what the tank levels in the app mean.",
        points: [
            "This shows the water level in the main village OHT (Overhead Tank).",
            "High level means good supply.",
            "Low level might mean pumping is required soon.",
            "The level goes down as water is supplied to homes."
        ],
        tip: "Check this status to understand current water availability in the village.",
        icon: Users,
    },
    {
        title: "Community Hygiene Tips",
        purpose: "Help keep our village water sources clean.",
        points: [
            "Do not wash clothes or utensils near public taps or handpumps.",
            "Keep the area around water points clean and dry.",
            "Ensure there is no stagnant water, as it can breed mosquitoes.",
            "Report any contamination you see immediately."
        ],
        tip: "A clean community leads to safe drinking water for everyone.",
        icon: Users,
    },
    {
        title: "Waste Management 101",
        purpose: "Simple rules for managing household waste.",
        points: [
            "Separate wet and dry waste at home.",
            "Do not throw any garbage into drains or water bodies.",
            "Use designated community bins for disposal.",
            "Compost your wet waste to create manure for plants."
        ],
        tip: "Proper waste management prevents drains from clogging and water from getting polluted.",
        icon: Trash,
    },
    {
        title: "Seasonal Water Usage",
        purpose: "Use water wisely according to the season.",
        points: [
            "In summer, water demand is high. Use water sparingly.",
            "During monsoon, practice rainwater harvesting to save groundwater.",
            "In winter, check pipes for leaks caused by temperature changes.",
            "Be mindful of supply schedules, which may change seasonally."
        ],
        tip: "Adapting your water use to the season helps ensure supply for the whole year.",
        icon: Clock,
    },
    {
        title: "Common Water Issues & Fixes",
        purpose: "Simple checks you can do at home.",
        points: [
            "No water? Check if the main valve to your house is open.",
            "Low pressure? Clean the aerators (filters) on your taps.",
            "Dirty water? Let the water run for a minute. If it continues, report it.",
            "Airlock in pipes? Open all taps for a few minutes to release trapped air."
        ],
        tip: "Sometimes a simple check can solve the problem. If not, use the app to report it.",
        icon: Wrench,
    },
    {
        title: "Your Rights & Responsibilities",
        purpose: "Being a responsible water user.",
        points: [
            "You have the right to get a regular and safe water supply.",
            "It is your responsibility to not waste water.",
            "You are responsible for reporting leaks or illegal connections.",
            "You must pay your water tariff on time to support the system."
        ],
        tip: "The water supply system belongs to the community. Let's protect it together.",
        icon: BookText,
    },
    {
        title: "Local Water Schemes",
        purpose: "Know about government schemes for you.",
        points: [
            "Jal Jeevan Mission (JJM) aims to provide a tap connection to every rural household.",
            "Swachh Bharat Mission focuses on sanitation and cleanliness.",
            "Ask your Gram Panchayat about specific schemes you can benefit from.",
        ],
        tip: "These schemes are for your benefit. Get informed and participate!",
        icon: BookText,
    },
    {
        title: "Safety & Emergency Contacts",
        purpose: "Know who to call during an emergency.",
        points: [
            "For major pipeline bursts, call the Gram Panchayat helpline immediately.",
            "If you suspect water contamination, stop using the water and report it.",
            "Find all important numbers in the 'Support & Help' section of the app.",
        ],
        tip: "Save the emergency helpline number on your phone for quick access.",
        icon: Phone,
    },
    {
        title: "Your Privacy Matters",
        purpose: "How we protect your data in this app.",
        points: [
            "Your personal information like name and number is kept secure.",
            "Location is only used when you report an issue to pinpoint the problem.",
            "Your data is used only for improving water services.",
        ],
        tip: "We are committed to protecting your privacy while providing better services.",
        icon: Lock,
    },
    {
        title: "Myth vs. Fact",
        purpose: "Busting common water conservation myths.",
        points: [
            "Myth: A small drip doesn't waste much water.",
            "Fact: One drop per second wastes over 10,000 liters a year!",
            "Myth: It's okay to let water run until it gets cold.",
            "Fact: Collect this water in a bucket and use it for plants.",
        ],
        tip: "Every drop counts. Small changes in habits make a big difference.",
        icon: Lightbulb,
    },
    {
        title: "Quick FAQ Guide",
        purpose: "Quick answers to top questions.",
        points: [
            "To report an issue, use the 'Issues' feature.",
            "To check supply time, see 'Community Updates'.",
            "To talk to an assistant, use the 'Assistant' feature.",
            "For contact numbers, visit 'Support & Help'."
        ],
        tip: "Most of your questions can be answered right here in the app!",
        icon: HelpCircle,
    }
];
