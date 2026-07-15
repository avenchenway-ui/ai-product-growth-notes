export const SITE_TITLE = "Chenwei | AI Product & Growth Notes";
export const SITE_DESCRIPTION =
	"Project notes on AI products, content systems, SEO, social distribution, and product launches.";

export interface MenuItem {
	label: string;
	url: string;
}

export const menuItems: MenuItem[] = [
	{ label: "home", url: "/" },
	{ label: "cases", url: "/cases" },
	{ label: "notes", url: "/writings" },
	{ label: "resources", url: "/resources" },
];

export const title = "Chenwei | AI Product & Growth Notes";
export const description = SITE_DESCRIPTION;
export const image = "/images/ogimage.png";
export const url = "https://github.com/avenchenway-ui/ai-product-growth-notes";

export const ogImage = {
	src: "/images/ogimage.png",
	alt: "AI Product & Growth Notes",
};

export const socialLinks = [
	{ label: "github", url: "https://github.com/avenchenway-ui" },
];
