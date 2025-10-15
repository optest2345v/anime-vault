import { useData } from '../context/DataContext';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';

const subTabConfig = {
  anime: [
    { id: 'animeMovies', label: 'Anime Movies' },
    { id: 'animeSeries', label: 'Anime Series' }
  ],
  movies: [
    { id: 'movies', label: 'Movies' },
    { id: 'series', label: 'Series' }
  ],
  animation: [
    { id: 'animatedMovies', label: 'Animated Movies' },
    { id: 'animatedSeries', label: 'Animated Series' }
  ]
};

export const SubTabs = () => {
  const { currentCategory, currentSubTab, setCurrentSubTab } = useData();
  const tabs = subTabConfig[currentCategory] || [];

  return (
    <Tabs value={currentSubTab} onValueChange={setCurrentSubTab} className="w-full">
      <TabsList className="bg-muted/50 w-full lg:w-auto" data-testid="sub-tabs">
        {tabs.map(tab => (
          <TabsTrigger
            key={tab.id}
            value={tab.id}
            data-testid={`subtab-${tab.id}`}
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-500 data-[state=active]:to-fuchsia-500 data-[state=active]:text-white"
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};
