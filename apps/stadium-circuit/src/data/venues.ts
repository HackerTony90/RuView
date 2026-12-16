export type League = 'NFL' | 'NBA' | 'MLB' | 'NHL'

export interface Venue {
  id: string
  team: string
  shortName: string
  league: League
  venue: string
  city: string
  state: string
  country: 'USA' | 'Canada'
  lat: number
  lng: number
  /** Rough average secondary-market ticket USD (CLAIMED / public averages). */
  avgTicket: number
  metro: string
  airport: string
}

/**
 * Active 2025–26 home venues for NFL, NBA, MLB, and NHL.
 * Coordinates are venue/arena locations; ticket figures are rough published
 * secondary/face-value averages rounded for planning — not live quotes.
 */
export const VENUES: Venue[] = [
  // —— NFL ——
  { id: 'nfl-ari', team: 'Arizona Cardinals', shortName: 'Cardinals', league: 'NFL', venue: 'State Farm Stadium', city: 'Glendale', state: 'AZ', country: 'USA', lat: 33.5275, lng: -112.2625, avgTicket: 215, metro: 'Phoenix', airport: 'PHX' },
  { id: 'nfl-atl', team: 'Atlanta Falcons', shortName: 'Falcons', league: 'NFL', venue: 'Mercedes-Benz Stadium', city: 'Atlanta', state: 'GA', country: 'USA', lat: 33.7554, lng: -84.4008, avgTicket: 235, metro: 'Atlanta', airport: 'ATL' },
  { id: 'nfl-bal', team: 'Baltimore Ravens', shortName: 'Ravens', league: 'NFL', venue: 'M&T Bank Stadium', city: 'Baltimore', state: 'MD', country: 'USA', lat: 39.2780, lng: -76.6227, avgTicket: 305, metro: 'Baltimore', airport: 'BWI' },
  { id: 'nfl-buf', team: 'Buffalo Bills', shortName: 'Bills', league: 'NFL', venue: 'Highmark Stadium', city: 'Orchard Park', state: 'NY', country: 'USA', lat: 42.7738, lng: -78.7870, avgTicket: 344, metro: 'Buffalo', airport: 'BUF' },
  { id: 'nfl-car', team: 'Carolina Panthers', shortName: 'Panthers', league: 'NFL', venue: 'Bank of America Stadium', city: 'Charlotte', state: 'NC', country: 'USA', lat: 35.2258, lng: -80.8528, avgTicket: 240, metro: 'Charlotte', airport: 'CLT' },
  { id: 'nfl-chi', team: 'Chicago Bears', shortName: 'Bears', league: 'NFL', venue: 'Soldier Field', city: 'Chicago', state: 'IL', country: 'USA', lat: 41.8623, lng: -87.6167, avgTicket: 380, metro: 'Chicago', airport: 'ORD' },
  { id: 'nfl-cin', team: 'Cincinnati Bengals', shortName: 'Bengals', league: 'NFL', venue: 'Paycor Stadium', city: 'Cincinnati', state: 'OH', country: 'USA', lat: 39.0954, lng: -84.5160, avgTicket: 206, metro: 'Cincinnati', airport: 'CVG' },
  { id: 'nfl-cle', team: 'Cleveland Browns', shortName: 'Browns', league: 'NFL', venue: 'Huntington Bank Field', city: 'Cleveland', state: 'OH', country: 'USA', lat: 41.5061, lng: -81.6995, avgTicket: 288, metro: 'Cleveland', airport: 'CLE' },
  { id: 'nfl-dal', team: 'Dallas Cowboys', shortName: 'Cowboys', league: 'NFL', venue: 'AT&T Stadium', city: 'Arlington', state: 'TX', country: 'USA', lat: 32.7473, lng: -97.0945, avgTicket: 446, metro: 'Dallas–Fort Worth', airport: 'DFW' },
  { id: 'nfl-den', team: 'Denver Broncos', shortName: 'Broncos', league: 'NFL', venue: 'Empower Field at Mile High', city: 'Denver', state: 'CO', country: 'USA', lat: 39.7439, lng: -105.0201, avgTicket: 320, metro: 'Denver', airport: 'DEN' },
  { id: 'nfl-det', team: 'Detroit Lions', shortName: 'Lions', league: 'NFL', venue: 'Ford Field', city: 'Detroit', state: 'MI', country: 'USA', lat: 42.3400, lng: -83.0456, avgTicket: 385, metro: 'Detroit', airport: 'DTW' },
  { id: 'nfl-gb', team: 'Green Bay Packers', shortName: 'Packers', league: 'NFL', venue: 'Lambeau Field', city: 'Green Bay', state: 'WI', country: 'USA', lat: 44.5013, lng: -88.0622, avgTicket: 363, metro: 'Green Bay', airport: 'GRB' },
  { id: 'nfl-hou', team: 'Houston Texans', shortName: 'Texans', league: 'NFL', venue: 'NRG Stadium', city: 'Houston', state: 'TX', country: 'USA', lat: 29.6847, lng: -95.4107, avgTicket: 220, metro: 'Houston', airport: 'IAH' },
  { id: 'nfl-ind', team: 'Indianapolis Colts', shortName: 'Colts', league: 'NFL', venue: 'Lucas Oil Stadium', city: 'Indianapolis', state: 'IN', country: 'USA', lat: 39.7601, lng: -86.1639, avgTicket: 229, metro: 'Indianapolis', airport: 'IND' },
  { id: 'nfl-jax', team: 'Jacksonville Jaguars', shortName: 'Jaguars', league: 'NFL', venue: 'EverBank Stadium', city: 'Jacksonville', state: 'FL', country: 'USA', lat: 30.3239, lng: -81.6373, avgTicket: 210, metro: 'Jacksonville', airport: 'JAX' },
  { id: 'nfl-kc', team: 'Kansas City Chiefs', shortName: 'Chiefs', league: 'NFL', venue: 'Arrowhead Stadium', city: 'Kansas City', state: 'MO', country: 'USA', lat: 39.0489, lng: -94.4839, avgTicket: 416, metro: 'Kansas City', airport: 'MCI' },
  { id: 'nfl-lv', team: 'Las Vegas Raiders', shortName: 'Raiders', league: 'NFL', venue: 'Allegiant Stadium', city: 'Paradise', state: 'NV', country: 'USA', lat: 36.0908, lng: -115.1836, avgTicket: 578, metro: 'Las Vegas', airport: 'LAS' },
  { id: 'nfl-lac', team: 'Los Angeles Chargers', shortName: 'Chargers', league: 'NFL', venue: 'SoFi Stadium', city: 'Inglewood', state: 'CA', country: 'USA', lat: 33.9535, lng: -118.3390, avgTicket: 262, metro: 'Los Angeles', airport: 'LAX' },
  { id: 'nfl-lar', team: 'Los Angeles Rams', shortName: 'Rams', league: 'NFL', venue: 'SoFi Stadium', city: 'Inglewood', state: 'CA', country: 'USA', lat: 33.9535, lng: -118.3390, avgTicket: 359, metro: 'Los Angeles', airport: 'LAX' },
  { id: 'nfl-mia', team: 'Miami Dolphins', shortName: 'Dolphins', league: 'NFL', venue: 'Hard Rock Stadium', city: 'Miami Gardens', state: 'FL', country: 'USA', lat: 25.9580, lng: -80.2389, avgTicket: 310, metro: 'Miami', airport: 'MIA' },
  { id: 'nfl-min', team: 'Minnesota Vikings', shortName: 'Vikings', league: 'NFL', venue: 'U.S. Bank Stadium', city: 'Minneapolis', state: 'MN', country: 'USA', lat: 44.9738, lng: -93.2577, avgTicket: 283, metro: 'Minneapolis–St. Paul', airport: 'MSP' },
  { id: 'nfl-ne', team: 'New England Patriots', shortName: 'Patriots', league: 'NFL', venue: 'Gillette Stadium', city: 'Foxborough', state: 'MA', country: 'USA', lat: 42.0909, lng: -71.2643, avgTicket: 468, metro: 'Boston', airport: 'BOS' },
  { id: 'nfl-no', team: 'New Orleans Saints', shortName: 'Saints', league: 'NFL', venue: 'Caesars Superdome', city: 'New Orleans', state: 'LA', country: 'USA', lat: 29.9511, lng: -90.0812, avgTicket: 252, metro: 'New Orleans', airport: 'MSY' },
  { id: 'nfl-nyg', team: 'New York Giants', shortName: 'Giants', league: 'NFL', venue: 'MetLife Stadium', city: 'East Rutherford', state: 'NJ', country: 'USA', lat: 40.8128, lng: -74.0742, avgTicket: 395, metro: 'New York', airport: 'EWR' },
  { id: 'nfl-nyj', team: 'New York Jets', shortName: 'Jets', league: 'NFL', venue: 'MetLife Stadium', city: 'East Rutherford', state: 'NJ', country: 'USA', lat: 40.8128, lng: -74.0742, avgTicket: 375, metro: 'New York', airport: 'EWR' },
  { id: 'nfl-phi', team: 'Philadelphia Eagles', shortName: 'Eagles', league: 'NFL', venue: 'Lincoln Financial Field', city: 'Philadelphia', state: 'PA', country: 'USA', lat: 39.9008, lng: -75.1675, avgTicket: 456, metro: 'Philadelphia', airport: 'PHL' },
  { id: 'nfl-pit', team: 'Pittsburgh Steelers', shortName: 'Steelers', league: 'NFL', venue: 'Acrisure Stadium', city: 'Pittsburgh', state: 'PA', country: 'USA', lat: 40.4468, lng: -80.0158, avgTicket: 339, metro: 'Pittsburgh', airport: 'PIT' },
  { id: 'nfl-sf', team: 'San Francisco 49ers', shortName: '49ers', league: 'NFL', venue: "Levi's Stadium", city: 'Santa Clara', state: 'CA', country: 'USA', lat: 37.4032, lng: -121.9698, avgTicket: 501, metro: 'Bay Area', airport: 'SJC' },
  { id: 'nfl-sea', team: 'Seattle Seahawks', shortName: 'Seahawks', league: 'NFL', venue: 'Lumen Field', city: 'Seattle', state: 'WA', country: 'USA', lat: 47.5952, lng: -122.3316, avgTicket: 295, metro: 'Seattle', airport: 'SEA' },
  { id: 'nfl-tb', team: 'Tampa Bay Buccaneers', shortName: 'Buccaneers', league: 'NFL', venue: 'Raymond James Stadium', city: 'Tampa', state: 'FL', country: 'USA', lat: 27.9759, lng: -82.5033, avgTicket: 273, metro: 'Tampa Bay', airport: 'TPA' },
  { id: 'nfl-ten', team: 'Tennessee Titans', shortName: 'Titans', league: 'NFL', venue: 'Nissan Stadium', city: 'Nashville', state: 'TN', country: 'USA', lat: 36.1665, lng: -86.7713, avgTicket: 232, metro: 'Nashville', airport: 'BNA' },
  { id: 'nfl-was', team: 'Washington Commanders', shortName: 'Commanders', league: 'NFL', venue: 'Northwest Stadium', city: 'Landover', state: 'MD', country: 'USA', lat: 38.9077, lng: -76.8645, avgTicket: 265, metro: 'Washington DC', airport: 'DCA' },

  // —— NBA ——
  { id: 'nba-atl', team: 'Atlanta Hawks', shortName: 'Hawks', league: 'NBA', venue: 'State Farm Arena', city: 'Atlanta', state: 'GA', country: 'USA', lat: 33.7573, lng: -84.3963, avgTicket: 190, metro: 'Atlanta', airport: 'ATL' },
  { id: 'nba-bos', team: 'Boston Celtics', shortName: 'Celtics', league: 'NBA', venue: 'TD Garden', city: 'Boston', state: 'MA', country: 'USA', lat: 42.3662, lng: -71.0621, avgTicket: 410, metro: 'Boston', airport: 'BOS' },
  { id: 'nba-bkn', team: 'Brooklyn Nets', shortName: 'Nets', league: 'NBA', venue: 'Barclays Center', city: 'Brooklyn', state: 'NY', country: 'USA', lat: 40.6826, lng: -73.9754, avgTicket: 270, metro: 'New York', airport: 'JFK' },
  { id: 'nba-cha', team: 'Charlotte Hornets', shortName: 'Hornets', league: 'NBA', venue: 'Spectrum Center', city: 'Charlotte', state: 'NC', country: 'USA', lat: 35.2251, lng: -80.8392, avgTicket: 140, metro: 'Charlotte', airport: 'CLT' },
  { id: 'nba-chi', team: 'Chicago Bulls', shortName: 'Bulls', league: 'NBA', venue: 'United Center', city: 'Chicago', state: 'IL', country: 'USA', lat: 41.8807, lng: -87.6742, avgTicket: 255, metro: 'Chicago', airport: 'ORD' },
  { id: 'nba-cle', team: 'Cleveland Cavaliers', shortName: 'Cavaliers', league: 'NBA', venue: 'Rocket Mortgage FieldHouse', city: 'Cleveland', state: 'OH', country: 'USA', lat: 41.4965, lng: -81.6882, avgTicket: 185, metro: 'Cleveland', airport: 'CLE' },
  { id: 'nba-dal', team: 'Dallas Mavericks', shortName: 'Mavericks', league: 'NBA', venue: 'American Airlines Center', city: 'Dallas', state: 'TX', country: 'USA', lat: 32.7905, lng: -96.8103, avgTicket: 240, metro: 'Dallas–Fort Worth', airport: 'DFW' },
  { id: 'nba-den', team: 'Denver Nuggets', shortName: 'Nuggets', league: 'NBA', venue: 'Ball Arena', city: 'Denver', state: 'CO', country: 'USA', lat: 39.7487, lng: -105.0077, avgTicket: 225, metro: 'Denver', airport: 'DEN' },
  { id: 'nba-det', team: 'Detroit Pistons', shortName: 'Pistons', league: 'NBA', venue: 'Little Caesars Arena', city: 'Detroit', state: 'MI', country: 'USA', lat: 42.3411, lng: -83.0550, avgTicket: 120, metro: 'Detroit', airport: 'DTW' },
  { id: 'nba-gsw', team: 'Golden State Warriors', shortName: 'Warriors', league: 'NBA', venue: 'Chase Center', city: 'San Francisco', state: 'CA', country: 'USA', lat: 37.7680, lng: -122.3877, avgTicket: 589, metro: 'Bay Area', airport: 'SFO' },
  { id: 'nba-hou', team: 'Houston Rockets', shortName: 'Rockets', league: 'NBA', venue: 'Toyota Center', city: 'Houston', state: 'TX', country: 'USA', lat: 29.7508, lng: -95.3621, avgTicket: 200, metro: 'Houston', airport: 'IAH' },
  { id: 'nba-ind', team: 'Indiana Pacers', shortName: 'Pacers', league: 'NBA', venue: 'Gainbridge Fieldhouse', city: 'Indianapolis', state: 'IN', country: 'USA', lat: 39.7640, lng: -86.1555, avgTicket: 150, metro: 'Indianapolis', airport: 'IND' },
  { id: 'nba-lac', team: 'LA Clippers', shortName: 'Clippers', league: 'NBA', venue: 'Intuit Dome', city: 'Inglewood', state: 'CA', country: 'USA', lat: 33.9447, lng: -118.3426, avgTicket: 215, metro: 'Los Angeles', airport: 'LAX' },
  { id: 'nba-lal', team: 'Los Angeles Lakers', shortName: 'Lakers', league: 'NBA', venue: 'Crypto.com Arena', city: 'Los Angeles', state: 'CA', country: 'USA', lat: 34.0430, lng: -118.2673, avgTicket: 562, metro: 'Los Angeles', airport: 'LAX' },
  { id: 'nba-mem', team: 'Memphis Grizzlies', shortName: 'Grizzlies', league: 'NBA', venue: 'FedExForum', city: 'Memphis', state: 'TN', country: 'USA', lat: 35.1382, lng: -90.0505, avgTicket: 110, metro: 'Memphis', airport: 'MEM' },
  { id: 'nba-mia', team: 'Miami Heat', shortName: 'Heat', league: 'NBA', venue: 'Kaseya Center', city: 'Miami', state: 'FL', country: 'USA', lat: 25.7814, lng: -80.1869, avgTicket: 260, metro: 'Miami', airport: 'MIA' },
  { id: 'nba-mil', team: 'Milwaukee Bucks', shortName: 'Bucks', league: 'NBA', venue: 'Fiserv Forum', city: 'Milwaukee', state: 'WI', country: 'USA', lat: 43.0451, lng: -87.9172, avgTicket: 210, metro: 'Milwaukee', airport: 'MKE' },
  { id: 'nba-min', team: 'Minnesota Timberwolves', shortName: 'Timberwolves', league: 'NBA', venue: 'Target Center', city: 'Minneapolis', state: 'MN', country: 'USA', lat: 44.9795, lng: -93.2761, avgTicket: 155, metro: 'Minneapolis–St. Paul', airport: 'MSP' },
  { id: 'nba-nop', team: 'New Orleans Pelicans', shortName: 'Pelicans', league: 'NBA', venue: 'Smoothie King Center', city: 'New Orleans', state: 'LA', country: 'USA', lat: 29.9490, lng: -90.0821, avgTicket: 160, metro: 'New Orleans', airport: 'MSY' },
  { id: 'nba-nyk', team: 'New York Knicks', shortName: 'Knicks', league: 'NBA', venue: 'Madison Square Garden', city: 'New York', state: 'NY', country: 'USA', lat: 40.7505, lng: -73.9934, avgTicket: 432, metro: 'New York', airport: 'LGA' },
  { id: 'nba-okc', team: 'Oklahoma City Thunder', shortName: 'Thunder', league: 'NBA', venue: 'Paycom Center', city: 'Oklahoma City', state: 'OK', country: 'USA', lat: 35.4634, lng: -97.5151, avgTicket: 135, metro: 'Oklahoma City', airport: 'OKC' },
  { id: 'nba-orl', team: 'Orlando Magic', shortName: 'Magic', league: 'NBA', venue: 'Kia Center', city: 'Orlando', state: 'FL', country: 'USA', lat: 28.5392, lng: -81.3839, avgTicket: 125, metro: 'Orlando', airport: 'MCO' },
  { id: 'nba-phi', team: 'Philadelphia 76ers', shortName: '76ers', league: 'NBA', venue: 'Xfinity Mobile Arena', city: 'Philadelphia', state: 'PA', country: 'USA', lat: 39.9012, lng: -75.1720, avgTicket: 250, metro: 'Philadelphia', airport: 'PHL' },
  { id: 'nba-phx', team: 'Phoenix Suns', shortName: 'Suns', league: 'NBA', venue: 'Mortgage Matchup Center', city: 'Phoenix', state: 'AZ', country: 'USA', lat: 33.4457, lng: -112.0712, avgTicket: 220, metro: 'Phoenix', airport: 'PHX' },
  { id: 'nba-por', team: 'Portland Trail Blazers', shortName: 'Trail Blazers', league: 'NBA', venue: 'Moda Center', city: 'Portland', state: 'OR', country: 'USA', lat: 45.5316, lng: -122.6668, avgTicket: 180, metro: 'Portland', airport: 'PDX' },
  { id: 'nba-sac', team: 'Sacramento Kings', shortName: 'Kings', league: 'NBA', venue: 'Golden 1 Center', city: 'Sacramento', state: 'CA', country: 'USA', lat: 38.5802, lng: -121.4997, avgTicket: 165, metro: 'Sacramento', airport: 'SMF' },
  { id: 'nba-sas', team: 'San Antonio Spurs', shortName: 'Spurs', league: 'NBA', venue: 'Frost Bank Center', city: 'San Antonio', state: 'TX', country: 'USA', lat: 29.4270, lng: -98.4375, avgTicket: 115, metro: 'San Antonio', airport: 'SAT' },
  { id: 'nba-tor', team: 'Toronto Raptors', shortName: 'Raptors', league: 'NBA', venue: 'Scotiabank Arena', city: 'Toronto', state: 'ON', country: 'Canada', lat: 43.6435, lng: -79.3791, avgTicket: 230, metro: 'Toronto', airport: 'YYZ' },
  { id: 'nba-uta', team: 'Utah Jazz', shortName: 'Jazz', league: 'NBA', venue: 'Delta Center', city: 'Salt Lake City', state: 'UT', country: 'USA', lat: 40.7683, lng: -111.9011, avgTicket: 130, metro: 'Salt Lake City', airport: 'SLC' },
  { id: 'nba-was', team: 'Washington Wizards', shortName: 'Wizards', league: 'NBA', venue: 'Capital One Arena', city: 'Washington', state: 'DC', country: 'USA', lat: 38.8981, lng: -77.0209, avgTicket: 170, metro: 'Washington DC', airport: 'DCA' },

  // —— MLB ——
  { id: 'mlb-ari', team: 'Arizona Diamondbacks', shortName: 'Diamondbacks', league: 'MLB', venue: 'Chase Field', city: 'Phoenix', state: 'AZ', country: 'USA', lat: 33.4453, lng: -112.0667, avgTicket: 30, metro: 'Phoenix', airport: 'PHX' },
  { id: 'mlb-atl', team: 'Atlanta Braves', shortName: 'Braves', league: 'MLB', venue: 'Truist Park', city: 'Cumberland', state: 'GA', country: 'USA', lat: 33.8907, lng: -84.4677, avgTicket: 125, metro: 'Atlanta', airport: 'ATL' },
  { id: 'mlb-bal', team: 'Baltimore Orioles', shortName: 'Orioles', league: 'MLB', venue: 'Oriole Park at Camden Yards', city: 'Baltimore', state: 'MD', country: 'USA', lat: 39.2839, lng: -76.6217, avgTicket: 65, metro: 'Baltimore', airport: 'BWI' },
  { id: 'mlb-bos', team: 'Boston Red Sox', shortName: 'Red Sox', league: 'MLB', venue: 'Fenway Park', city: 'Boston', state: 'MA', country: 'USA', lat: 42.3467, lng: -71.0972, avgTicket: 167, metro: 'Boston', airport: 'BOS' },
  { id: 'mlb-chc', team: 'Chicago Cubs', shortName: 'Cubs', league: 'MLB', venue: 'Wrigley Field', city: 'Chicago', state: 'IL', country: 'USA', lat: 41.9484, lng: -87.6553, avgTicket: 150, metro: 'Chicago', airport: 'ORD' },
  { id: 'mlb-cws', team: 'Chicago White Sox', shortName: 'White Sox', league: 'MLB', venue: 'Rate Field', city: 'Chicago', state: 'IL', country: 'USA', lat: 41.8299, lng: -87.6338, avgTicket: 55, metro: 'Chicago', airport: 'MDW' },
  { id: 'mlb-cin', team: 'Cincinnati Reds', shortName: 'Reds', league: 'MLB', venue: 'Great American Ball Park', city: 'Cincinnati', state: 'OH', country: 'USA', lat: 39.0979, lng: -84.5082, avgTicket: 50, metro: 'Cincinnati', airport: 'CVG' },
  { id: 'mlb-cle', team: 'Cleveland Guardians', shortName: 'Guardians', league: 'MLB', venue: 'Progressive Field', city: 'Cleveland', state: 'OH', country: 'USA', lat: 41.4962, lng: -81.6852, avgTicket: 60, metro: 'Cleveland', airport: 'CLE' },
  { id: 'mlb-col', team: 'Colorado Rockies', shortName: 'Rockies', league: 'MLB', venue: 'Coors Field', city: 'Denver', state: 'CO', country: 'USA', lat: 39.7559, lng: -104.9942, avgTicket: 25, metro: 'Denver', airport: 'DEN' },
  { id: 'mlb-det', team: 'Detroit Tigers', shortName: 'Tigers', league: 'MLB', venue: 'Comerica Park', city: 'Detroit', state: 'MI', country: 'USA', lat: 42.3390, lng: -83.0485, avgTicket: 70, metro: 'Detroit', airport: 'DTW' },
  { id: 'mlb-hou', team: 'Houston Astros', shortName: 'Astros', league: 'MLB', venue: 'Daikin Park', city: 'Houston', state: 'TX', country: 'USA', lat: 29.7573, lng: -95.3555, avgTicket: 140, metro: 'Houston', airport: 'IAH' },
  { id: 'mlb-kc', team: 'Kansas City Royals', shortName: 'Royals', league: 'MLB', venue: 'Kauffman Stadium', city: 'Kansas City', state: 'MO', country: 'USA', lat: 39.0517, lng: -94.4803, avgTicket: 75, metro: 'Kansas City', airport: 'MCI' },
  { id: 'mlb-laa', team: 'Los Angeles Angels', shortName: 'Angels', league: 'MLB', venue: 'Angel Stadium', city: 'Anaheim', state: 'CA', country: 'USA', lat: 33.8003, lng: -117.8827, avgTicket: 80, metro: 'Los Angeles', airport: 'SNA' },
  { id: 'mlb-lad', team: 'Los Angeles Dodgers', shortName: 'Dodgers', league: 'MLB', venue: 'Dodger Stadium', city: 'Los Angeles', state: 'CA', country: 'USA', lat: 34.0739, lng: -118.2400, avgTicket: 155, metro: 'Los Angeles', airport: 'LAX' },
  { id: 'mlb-mia', team: 'Miami Marlins', shortName: 'Marlins', league: 'MLB', venue: 'loanDepot park', city: 'Miami', state: 'FL', country: 'USA', lat: 25.7781, lng: -80.2197, avgTicket: 35, metro: 'Miami', airport: 'MIA' },
  { id: 'mlb-mil', team: 'Milwaukee Brewers', shortName: 'Brewers', league: 'MLB', venue: 'American Family Field', city: 'Milwaukee', state: 'WI', country: 'USA', lat: 43.0280, lng: -87.9712, avgTicket: 90, metro: 'Milwaukee', airport: 'MKE' },
  { id: 'mlb-min', team: 'Minnesota Twins', shortName: 'Twins', league: 'MLB', venue: 'Target Field', city: 'Minneapolis', state: 'MN', country: 'USA', lat: 44.9817, lng: -93.2776, avgTicket: 85, metro: 'Minneapolis–St. Paul', airport: 'MSP' },
  { id: 'mlb-nym', team: 'New York Mets', shortName: 'Mets', league: 'MLB', venue: 'Citi Field', city: 'Queens', state: 'NY', country: 'USA', lat: 40.7571, lng: -73.8458, avgTicket: 120, metro: 'New York', airport: 'LGA' },
  { id: 'mlb-nyy', team: 'New York Yankees', shortName: 'Yankees', league: 'MLB', venue: 'Yankee Stadium', city: 'Bronx', state: 'NY', country: 'USA', lat: 40.8296, lng: -73.9262, avgTicket: 160, metro: 'New York', airport: 'LGA' },
  { id: 'mlb-ath', team: 'Athletics', shortName: 'Athletics', league: 'MLB', venue: 'Sutter Health Park', city: 'West Sacramento', state: 'CA', country: 'USA', lat: 38.5804, lng: -121.5133, avgTicket: 45, metro: 'Sacramento', airport: 'SMF' },
  { id: 'mlb-phi', team: 'Philadelphia Phillies', shortName: 'Phillies', league: 'MLB', venue: 'Citizens Bank Park', city: 'Philadelphia', state: 'PA', country: 'USA', lat: 39.9061, lng: -75.1665, avgTicket: 130, metro: 'Philadelphia', airport: 'PHL' },
  { id: 'mlb-pit', team: 'Pittsburgh Pirates', shortName: 'Pirates', league: 'MLB', venue: 'PNC Park', city: 'Pittsburgh', state: 'PA', country: 'USA', lat: 40.4469, lng: -80.0057, avgTicket: 55, metro: 'Pittsburgh', airport: 'PIT' },
  { id: 'mlb-sd', team: 'San Diego Padres', shortName: 'Padres', league: 'MLB', venue: 'Petco Park', city: 'San Diego', state: 'CA', country: 'USA', lat: 32.7076, lng: -117.1570, avgTicket: 95, metro: 'San Diego', airport: 'SAN' },
  { id: 'mlb-sf', team: 'San Francisco Giants', shortName: 'Giants', league: 'MLB', venue: 'Oracle Park', city: 'San Francisco', state: 'CA', country: 'USA', lat: 37.7786, lng: -122.3893, avgTicket: 145, metro: 'Bay Area', airport: 'SFO' },
  { id: 'mlb-sea', team: 'Seattle Mariners', shortName: 'Mariners', league: 'MLB', venue: 'T-Mobile Park', city: 'Seattle', state: 'WA', country: 'USA', lat: 47.5914, lng: -122.3325, avgTicket: 105, metro: 'Seattle', airport: 'SEA' },
  { id: 'mlb-stl', team: 'St. Louis Cardinals', shortName: 'Cardinals', league: 'MLB', venue: 'Busch Stadium', city: 'St. Louis', state: 'MO', country: 'USA', lat: 38.6226, lng: -90.1928, avgTicket: 135, metro: 'St. Louis', airport: 'STL' },
  { id: 'mlb-tb', team: 'Tampa Bay Rays', shortName: 'Rays', league: 'MLB', venue: 'George M. Steinbrenner Field', city: 'Tampa', state: 'FL', country: 'USA', lat: 27.9756, lng: -82.5060, avgTicket: 40, metro: 'Tampa Bay', airport: 'TPA' },
  { id: 'mlb-tex', team: 'Texas Rangers', shortName: 'Rangers', league: 'MLB', venue: 'Globe Life Field', city: 'Arlington', state: 'TX', country: 'USA', lat: 32.7472, lng: -97.0815, avgTicket: 100, metro: 'Dallas–Fort Worth', airport: 'DFW' },
  { id: 'mlb-tor', team: 'Toronto Blue Jays', shortName: 'Blue Jays', league: 'MLB', venue: 'Rogers Centre', city: 'Toronto', state: 'ON', country: 'Canada', lat: 43.6414, lng: -79.3894, avgTicket: 110, metro: 'Toronto', airport: 'YYZ' },
  { id: 'mlb-wsh', team: 'Washington Nationals', shortName: 'Nationals', league: 'MLB', venue: 'Nationals Park', city: 'Washington', state: 'DC', country: 'USA', lat: 38.8730, lng: -77.0074, avgTicket: 115, metro: 'Washington DC', airport: 'DCA' },

  // —— NHL ——
  { id: 'nhl-ana', team: 'Anaheim Ducks', shortName: 'Ducks', league: 'NHL', venue: 'Honda Center', city: 'Anaheim', state: 'CA', country: 'USA', lat: 33.8078, lng: -117.8765, avgTicket: 175, metro: 'Los Angeles', airport: 'SNA' },
  { id: 'nhl-bos', team: 'Boston Bruins', shortName: 'Bruins', league: 'NHL', venue: 'TD Garden', city: 'Boston', state: 'MA', country: 'USA', lat: 42.3662, lng: -71.0621, avgTicket: 310, metro: 'Boston', airport: 'BOS' },
  { id: 'nhl-buf', team: 'Buffalo Sabres', shortName: 'Sabres', league: 'NHL', venue: 'KeyBank Center', city: 'Buffalo', state: 'NY', country: 'USA', lat: 42.8750, lng: -78.8764, avgTicket: 200, metro: 'Buffalo', airport: 'BUF' },
  { id: 'nhl-cgy', team: 'Calgary Flames', shortName: 'Flames', league: 'NHL', venue: 'Scotiabank Saddledome', city: 'Calgary', state: 'AB', country: 'Canada', lat: 51.0374, lng: -114.0519, avgTicket: 245, metro: 'Calgary', airport: 'YYC' },
  { id: 'nhl-car', team: 'Carolina Hurricanes', shortName: 'Hurricanes', league: 'NHL', venue: 'Lenovo Center', city: 'Raleigh', state: 'NC', country: 'USA', lat: 35.8033, lng: -78.7219, avgTicket: 170, metro: 'Raleigh', airport: 'RDU' },
  { id: 'nhl-chi', team: 'Chicago Blackhawks', shortName: 'Blackhawks', league: 'NHL', venue: 'United Center', city: 'Chicago', state: 'IL', country: 'USA', lat: 41.8807, lng: -87.6742, avgTicket: 320, metro: 'Chicago', airport: 'ORD' },
  { id: 'nhl-col', team: 'Colorado Avalanche', shortName: 'Avalanche', league: 'NHL', venue: 'Ball Arena', city: 'Denver', state: 'CO', country: 'USA', lat: 39.7487, lng: -105.0077, avgTicket: 205, metro: 'Denver', airport: 'DEN' },
  { id: 'nhl-cbj', team: 'Columbus Blue Jackets', shortName: 'Blue Jackets', league: 'NHL', venue: 'Nationwide Arena', city: 'Columbus', state: 'OH', country: 'USA', lat: 39.9692, lng: -83.0061, avgTicket: 165, metro: 'Columbus', airport: 'CMH' },
  { id: 'nhl-dal', team: 'Dallas Stars', shortName: 'Stars', league: 'NHL', venue: 'American Airlines Center', city: 'Dallas', state: 'TX', country: 'USA', lat: 32.7905, lng: -96.8103, avgTicket: 220, metro: 'Dallas–Fort Worth', airport: 'DFW' },
  { id: 'nhl-det', team: 'Detroit Red Wings', shortName: 'Red Wings', league: 'NHL', venue: 'Little Caesars Arena', city: 'Detroit', state: 'MI', country: 'USA', lat: 42.3411, lng: -83.0550, avgTicket: 225, metro: 'Detroit', airport: 'DTW' },
  { id: 'nhl-edm', team: 'Edmonton Oilers', shortName: 'Oilers', league: 'NHL', venue: 'Rogers Place', city: 'Edmonton', state: 'AB', country: 'Canada', lat: 53.5469, lng: -113.4978, avgTicket: 275, metro: 'Edmonton', airport: 'YEG' },
  { id: 'nhl-fla', team: 'Florida Panthers', shortName: 'Panthers', league: 'NHL', venue: 'Amerant Bank Arena', city: 'Sunrise', state: 'FL', country: 'USA', lat: 26.1585, lng: -80.3256, avgTicket: 180, metro: 'Miami', airport: 'FLL' },
  { id: 'nhl-la', team: 'Los Angeles Kings', shortName: 'Kings', league: 'NHL', venue: 'Crypto.com Arena', city: 'Los Angeles', state: 'CA', country: 'USA', lat: 34.0430, lng: -118.2673, avgTicket: 255, metro: 'Los Angeles', airport: 'LAX' },
  { id: 'nhl-min', team: 'Minnesota Wild', shortName: 'Wild', league: 'NHL', venue: 'Xcel Energy Center', city: 'St. Paul', state: 'MN', country: 'USA', lat: 44.9448, lng: -93.1011, avgTicket: 240, metro: 'Minneapolis–St. Paul', airport: 'MSP' },
  { id: 'nhl-mtl', team: 'Montreal Canadiens', shortName: 'Canadiens', league: 'NHL', venue: 'Bell Centre', city: 'Montreal', state: 'QC', country: 'Canada', lat: 45.4961, lng: -73.5693, avgTicket: 300, metro: 'Montreal', airport: 'YUL' },
  { id: 'nhl-nsh', team: 'Nashville Predators', shortName: 'Predators', league: 'NHL', venue: 'Bridgestone Arena', city: 'Nashville', state: 'TN', country: 'USA', lat: 36.1592, lng: -86.7785, avgTicket: 230, metro: 'Nashville', airport: 'BNA' },
  { id: 'nhl-nj', team: 'New Jersey Devils', shortName: 'Devils', league: 'NHL', venue: 'Prudential Center', city: 'Newark', state: 'NJ', country: 'USA', lat: 40.7336, lng: -74.1711, avgTicket: 160, metro: 'New York', airport: 'EWR' },
  { id: 'nhl-nyi', team: 'New York Islanders', shortName: 'Islanders', league: 'NHL', venue: 'UBS Arena', city: 'Elmont', state: 'NY', country: 'USA', lat: 40.7118, lng: -73.7260, avgTicket: 210, metro: 'New York', airport: 'JFK' },
  { id: 'nhl-nyr', team: 'New York Rangers', shortName: 'Rangers', league: 'NHL', venue: 'Madison Square Garden', city: 'New York', state: 'NY', country: 'USA', lat: 40.7505, lng: -73.9934, avgTicket: 363, metro: 'New York', airport: 'LGA' },
  { id: 'nhl-ott', team: 'Ottawa Senators', shortName: 'Senators', league: 'NHL', venue: 'Canadian Tire Centre', city: 'Ottawa', state: 'ON', country: 'Canada', lat: 45.2969, lng: -75.9271, avgTicket: 190, metro: 'Ottawa', airport: 'YOW' },
  { id: 'nhl-phi', team: 'Philadelphia Flyers', shortName: 'Flyers', league: 'NHL', venue: 'Xfinity Mobile Arena', city: 'Philadelphia', state: 'PA', country: 'USA', lat: 39.9012, lng: -75.1720, avgTicket: 290, metro: 'Philadelphia', airport: 'PHL' },
  { id: 'nhl-pit', team: 'Pittsburgh Penguins', shortName: 'Penguins', league: 'NHL', venue: 'PPG Paints Arena', city: 'Pittsburgh', state: 'PA', country: 'USA', lat: 40.4394, lng: -79.9894, avgTicket: 285, metro: 'Pittsburgh', airport: 'PIT' },
  { id: 'nhl-sj', team: 'San Jose Sharks', shortName: 'Sharks', league: 'NHL', venue: 'SAP Center', city: 'San Jose', state: 'CA', country: 'USA', lat: 37.3327, lng: -121.9012, avgTicket: 250, metro: 'Bay Area', airport: 'SJC' },
  { id: 'nhl-sea', team: 'Seattle Kraken', shortName: 'Kraken', league: 'NHL', venue: 'Climate Pledge Arena', city: 'Seattle', state: 'WA', country: 'USA', lat: 47.6221, lng: -122.3540, avgTicket: 230, metro: 'Seattle', airport: 'SEA' },
  { id: 'nhl-stl', team: 'St. Louis Blues', shortName: 'Blues', league: 'NHL', venue: 'Enterprise Center', city: 'St. Louis', state: 'MO', country: 'USA', lat: 38.6268, lng: -90.2026, avgTicket: 215, metro: 'St. Louis', airport: 'STL' },
  { id: 'nhl-tb', team: 'Tampa Bay Lightning', shortName: 'Lightning', league: 'NHL', venue: 'Benchmark International Arena', city: 'Tampa', state: 'FL', country: 'USA', lat: 27.9427, lng: -82.4518, avgTicket: 235, metro: 'Tampa Bay', airport: 'TPA' },
  { id: 'nhl-tor', team: 'Toronto Maple Leafs', shortName: 'Maple Leafs', league: 'NHL', venue: 'Scotiabank Arena', city: 'Toronto', state: 'ON', country: 'Canada', lat: 43.6435, lng: -79.3791, avgTicket: 385, metro: 'Toronto', airport: 'YYZ' },
  { id: 'nhl-uta', team: 'Utah Mammoth', shortName: 'Mammoth', league: 'NHL', venue: 'Delta Center', city: 'Salt Lake City', state: 'UT', country: 'USA', lat: 40.7683, lng: -111.9011, avgTicket: 185, metro: 'Salt Lake City', airport: 'SLC' },
  { id: 'nhl-van', team: 'Vancouver Canucks', shortName: 'Canucks', league: 'NHL', venue: 'Rogers Arena', city: 'Vancouver', state: 'BC', country: 'Canada', lat: 49.2778, lng: -123.1089, avgTicket: 270, metro: 'Vancouver', airport: 'YVR' },
  { id: 'nhl-vgk', team: 'Vegas Golden Knights', shortName: 'Golden Knights', league: 'NHL', venue: 'T-Mobile Arena', city: 'Las Vegas', state: 'NV', country: 'USA', lat: 36.1028, lng: -115.1781, avgTicket: 305, metro: 'Las Vegas', airport: 'LAS' },
  { id: 'nhl-wsh', team: 'Washington Capitals', shortName: 'Capitals', league: 'NHL', venue: 'Capital One Arena', city: 'Washington', state: 'DC', country: 'USA', lat: 38.8981, lng: -77.0209, avgTicket: 260, metro: 'Washington DC', airport: 'DCA' },
  { id: 'nhl-wpg', team: 'Winnipeg Jets', shortName: 'Jets', league: 'NHL', venue: 'Canada Life Centre', city: 'Winnipeg', state: 'MB', country: 'Canada', lat: 49.8927, lng: -97.1437, avgTicket: 195, metro: 'Winnipeg', airport: 'YWG' },
]

export const LEAGUES: League[] = ['NFL', 'NBA', 'MLB', 'NHL']

export const LEAGUE_COLORS: Record<League, string> = {
  NFL: '#c4a35a',
  NBA: '#e07a3d',
  MLB: '#4f8f6a',
  NHL: '#5b8fb8',
}

export function venuesByLeague(leagues: League[]): Venue[] {
  const set = new Set(leagues)
  return VENUES.filter((v) => set.has(v.league))
}
