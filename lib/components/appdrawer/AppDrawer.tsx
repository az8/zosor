import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import {
  MusicNote as MusicNoteIcon,
  SportsEsports as SportsEsportsIcon,
  SupportAgent as SupportAgentIcon
} from '@mui/icons-material';
import { styled, useTheme } from '@mui/material/styles';
import Link from 'next/link';
import { usePathname } from 'next/navigation'

const pages = [
  { name: 'staffing', icon: <SupportAgentIcon /> },
  { name: 'music', icon: <MusicNoteIcon /> },
  { name: 'games', icon: <SportsEsportsIcon /> }
];


// Define an interface for the props
interface DrawerProps {
  open: boolean;
  drawerWidth: number;
}

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  justifyContent: 'center',
}));


export default function AppDrawer({ open, drawerWidth }: DrawerProps) {

  const theme = useTheme();
  const pathname = usePathname();

  const currentPage = pathname && pathname.split("/")[1];

  return (
    <Drawer
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
        },
      }}
      variant="persistent"
      anchor="left"
      open={open}
    >
      <DrawerHeader>
        <Typography variant="h6" noWrap component="div">
          Zosor
        </Typography>
      </DrawerHeader>
      <div style={{ display: "flex", justifyContent: "space-between", flexDirection: "column", height: "100%" }} >
        <List sx={{ paddingY: "0px" }}>
          {
            pages.map(page => (
              <Link
                key={`${page.name}Draweritem`}
                href={`/${page.name}`}
              >
                <ListItem disablePadding sx={{
                  borderRadius: "5px",
                  background: currentPage === page.name ? "#f0f2ff" : "",
                }}>
                  <ListItemButton>
                    <ListItemIcon sx={{ color: currentPage === page.name ? "#7973d5" : "" }}>
                      {page.icon}
                    </ListItemIcon>
                    <ListItemText primary={page.name.charAt(0).toUpperCase() + page.name.slice(1)} />
                  </ListItemButton>
                </ListItem>
              </Link>
            ))
          }

        </List>
        <p style={{ textAlign: "center", fontSize: "12px", color: theme.palette.text.secondary, marginBottom: "10px" }} >
          &copy; 2026 Zosor. All rights reserved.
        </p>
      </div>
    </Drawer>
  );
}
