import { Home, Building2, Droplets, Paintbrush, TreePine, Palette, Box } from "lucide-react";

export function CategoryIcon({ name, ...props }) {
    switch (name) {
        case "Home":
            return <Home {...props} />;
        case "Building2":
            return <Building2 {...props} />;
        case "Droplets":
            return <Droplets {...props} />;
        case "Paintbrush":
            return <Paintbrush {...props} />;
        case "TreePine":
            return <TreePine {...props} />;
        case "Palette":
            return <Palette {...props} />;
        case "Box":
            return <Box {...props} />;
        default:
            return <Box {...props} />;
    }
}
