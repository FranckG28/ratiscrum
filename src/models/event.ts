import { EventPreview } from "./event-preview";
import { Member } from "./member";
import { Reward } from "./reward";

export interface Event extends EventPreview {
    location: string;
    excerpt: string;
    tags: string[];
    technologies: string;
    projectLink: string;
    eventLink: string;
    sourceLink: string;
    videoId: string;
    inProgress?: boolean;
    projectName: string;
    logo?: string;
    logoBackground?: string;
    accent?: string;
    color: string;
    emblem?: string;
    teams?: number;
    members: Member[];
    rewards: Reward[];
    galleryImages: string[];
    projectImages: string[];
}