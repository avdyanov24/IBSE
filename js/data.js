// Base connections — always shown (first 5 are fixed on network page)
const connectionsData = [
    { id: 1,  initials: 'AM', name: 'Alex Marinov',      headline: 'UI/UX Designer at Design Studio',       mutualConnections: 5  },
    { id: 2,  initials: 'ET', name: 'Elena Todorova',     headline: 'Full Stack Developer at Tech Corp',      mutualConnections: 8  },
    { id: 3,  initials: 'MP', name: 'Maria Petrova',      headline: 'Front-End Developer at StartUp Inc',     mutualConnections: 3  },
    { id: 4,  initials: 'GS', name: 'Georgi Stoyanov',    headline: 'Product Manager at Innovation Labs',     mutualConnections: 12 },
    { id: 5,  initials: 'NP', name: 'Nikola Petrov',      headline: 'Backend Developer at Cloud Systems',     mutualConnections: 7  },
    // extra — only used for other pages
    { id: 6,  initials: 'IK', name: 'Iva Kostadinova',    headline: 'Graphic Designer at Creative Agency',    mutualConnections: 4  },
    { id: 7,  initials: 'SD', name: 'Sofia Dimitrova',    headline: 'Marketing Specialist at Brand Co',       mutualConnections: 6  },
    { id: 8,  initials: 'JK', name: 'James Kumar',        headline: 'Senior Developer at Code Labs',          mutualConnections: 9  },
    { id: 9,  initials: 'RC', name: 'Rachel Chen',        headline: 'UX Researcher at Design Corp',           mutualConnections: 5  },
    { id: 10, initials: 'LS', name: 'Lucas Silva',        headline: 'Data Scientist at Analytics Inc',        mutualConnections: 11 },
    { id: 11, initials: 'VK', name: 'Vasil Karapandzov',  headline: 'DevOps Engineer at Infrastructure Co',   mutualConnections: 6  },
    { id: 12, initials: 'AP', name: 'Anna Petkova',       headline: 'Product Designer at Digital Studio',     mutualConnections: 8  }
];

// Large suggestion pool — shown in "People you may know" sidebar
const allSuggestionsPool = [
    { id: 101, initials: 'MV', name: 'Marina Vasileva',     headline: 'Data Engineer at TechFlow',              mutualConnections: 4  },
    { id: 102, initials: 'TG', name: 'Tigran Grigoryan',    headline: 'Full Stack Developer at AppWorks',        mutualConnections: 6  },
    { id: 103, initials: 'KB', name: 'Katrina Borova',      headline: 'UI Designer at Pixel Studio',             mutualConnections: 2  },
    { id: 104, initials: 'OT', name: 'Ognyan Todorov',      headline: 'DevOps Engineer at CloudBase',            mutualConnections: 9  },
    { id: 105, initials: 'DS', name: 'Diana Slavova',       headline: 'Product Manager at ScaleUp',              mutualConnections: 5  },
    { id: 106, initials: 'MM', name: 'Martin Marinov',      headline: 'Frontend Developer at WebCraft',          mutualConnections: 7  },
    { id: 107, initials: 'VN', name: 'Vilma Nikolova',      headline: 'QA Engineer at TestLab',                  mutualConnections: 3  },
    { id: 108, initials: 'RK', name: 'Radostin Karamfilov', headline: 'Database Administrator at DataCore',      mutualConnections: 8  },
    { id: 109, initials: 'ES', name: 'Emilia Stefanova',    headline: 'Business Analyst at Insight Co',          mutualConnections: 5  },
    { id: 110, initials: 'BZ', name: 'Borislav Zhekov',     headline: 'Security Engineer at CipherNet',          mutualConnections: 11 },
    { id: 111, initials: 'KH', name: 'Kalina Hristova',     headline: 'Product Designer at Forma Studio',        mutualConnections: 4  },
    { id: 112, initials: 'TV', name: 'Todor Vasilev',       headline: 'Backend Developer at Node Systems',       mutualConnections: 6  },
    { id: 113, initials: 'MI', name: 'Milena Ivanova',      headline: 'Marketing Manager at GrowthLab',          mutualConnections: 3  },
    { id: 114, initials: 'SK', name: 'Stefan Kolev',        headline: 'Solutions Architect at CloudArch',        mutualConnections: 13 },
    { id: 115, initials: 'LP', name: 'Lilia Petanova',      headline: 'Data Scientist at AI Metrics',            mutualConnections: 7  },
    { id: 116, initials: 'NM', name: 'Nikolay Martinov',    headline: 'Mobile Developer at AppForge',            mutualConnections: 5  },
    { id: 117, initials: 'PG', name: 'Petya Georgieva',     headline: 'HR Manager at PeopleFirst',               mutualConnections: 2  },
    { id: 118, initials: 'GK', name: 'Gergana Karimova',    headline: 'Content Strategist at MediaHouse',        mutualConnections: 6  },
    { id: 119, initials: 'DM', name: 'Dimitar Mitev',       headline: 'Cloud Engineer at SkyOps',                mutualConnections: 8  },
    { id: 120, initials: 'YB', name: 'Yana Boyanova',       headline: 'Frontend Engineer at ReactLab',           mutualConnections: 4  },
    { id: 121, initials: 'HN', name: 'Hristo Nenov',        headline: 'Platform Engineer at Infra Hub',          mutualConnections: 10 },
    { id: 122, initials: 'CI', name: 'Cristina Ivanova',    headline: 'UX Lead at ExperienceCo',                 mutualConnections: 7  },
    { id: 123, initials: 'BT', name: 'Boris Tanev',         headline: 'Backend Engineer at ByteStream',          mutualConnections: 5  },
    { id: 124, initials: 'ZP', name: 'Zdravka Popova',      headline: 'Product Analyst at DataDriven',           mutualConnections: 3  },
    { id: 125, initials: 'IB', name: 'Ivan Borisov',        headline: 'DevOps Lead at PipelineOps',              mutualConnections: 9  },
    { id: 126, initials: 'RN', name: 'Rositsa Nedeva',      headline: 'Mobile Designer at AppShape',             mutualConnections: 6  },
    { id: 127, initials: 'TT', name: 'Teodora Tsvetanova',  headline: 'Scrum Master at AgileTeam',               mutualConnections: 4  },
    { id: 128, initials: 'PD', name: 'Plamen Denchev',      headline: 'Fullstack Engineer at CodeVault',         mutualConnections: 11 },
    { id: 129, initials: 'AL', name: 'Aneta Lazarova',      headline: 'Software Engineer at SoftSys',            mutualConnections: 2  },
    { id: 130, initials: 'VV', name: 'Vladimir Vladimirov', headline: 'Machine Learning Engineer at AI Works',   mutualConnections: 8  }
];

/**
 * Returns a stable-random subset for this page load, excluding already-connected IDs.
 * Uses a per-load seed so toggling expand/collapse doesn't re-shuffle.
 */
function getRandomSuggestions(count, excludeIds = []) {
    const pool = allSuggestionsPool.filter(p => !excludeIds.includes(p.id));
    // Seed from the second the page loaded — stable for this load, different next refresh
    const seed = Math.floor(Date.now() / 1000);
    const shuffled = pool.slice().sort((a, b) => {
        const ha = (Math.sin(seed * 9301 + a.id * 49297) * 233280) % 1;
        const hb = (Math.sin(seed * 9301 + b.id * 49297) * 233280) % 1;
        return ha - hb;
    });
    return shuffled.slice(0, count);
}
