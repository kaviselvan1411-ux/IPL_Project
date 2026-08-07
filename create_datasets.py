"""
create_datasets.py
Generates realistic matches.csv and deliveries.csv datasets for IPL Match Data Analysis (2018 - 2026).
"""

import csv
import random
from datetime import datetime, timedelta

# Set seed for reproducibility
random.seed(42)

all_teams = [
    'Chennai Super Kings',
    'Mumbai Indians',
    'Royal Challengers Bangalore',
    'Kolkata Knight Riders',
    'Delhi Capitals',
    'Rajasthan Royals',
    'Punjab Kings',
    'Sunrisers Hyderabad',
    'Gujarat Titans',
    'Lucknow Super Giants'
]

venues = [
    'M Chinnaswamy Stadium, Bengaluru',
    'Wankhede Stadium, Mumbai',
    'MA Chidambaram Stadium, Chepauk, Chennai',
    'Eden Gardens, Kolkata',
    'Arun Jaitley Stadium, Delhi',
    'Rajiv Gandhi International Stadium, Hyderabad',
    'Sawai Mansingh Stadium, Jaipur',
    'Punjab Cricket Association Stadium, Mohali',
    'Narendra Modi Stadium, Ahmedabad',
    'BRSABV Ekana Cricket Stadium, Lucknow'
]

cities = [
    'Bengaluru', 'Mumbai', 'Chennai', 'Kolkata',
    'Delhi', 'Hyderabad', 'Jaipur', 'Chandigarh',
    'Ahmedabad', 'Lucknow'
]

city_venue_map = dict(zip(cities, venues))

batsmen = [
    'V Kohli', 'S Dhawan', 'RG Sharma', 'DA Warner', 'SK Raina',
    'MS Dhoni', 'AB de Villiers', 'CH Gayle', 'KL Rahul', 'KD Karthik',
    'RR Pant', 'SV Samson', 'SA Yadav', 'F du Plessis', 'Shubman Gill',
    'HH Pandya', 'YBK Jaiswal', 'Rinku Singh', 'Ruturaj Gaikwad', 'LS Livingstone'
]

bowlers = [
    'DJ Bravo', 'SL Malinga', 'SP Narine', 'YS Chahal', 'R Ashwin',
    'B Kumar', 'A Mishra', 'PP Chawla', 'JJ Bumrah', 'Harbhajan Singh',
    'RA Jadeja', 'AR Patel', 'Rashid Khan', 'UT Yadav', 'K Rabada',
    'Mohammed Shami', 'Arshdeep Singh', 'Kuldeep Yadav', 'CV Varun', 'Siraj'
]

seasons = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]

match_records = []
delivery_records = []

match_id = 1

for season in seasons:
    # 2018-2021 had 8 teams; 2022-2026 has 10 teams (including GT & LSG)
    active_teams = all_teams[:8] if season < 2022 else all_teams
    num_matches = 24 if season < 2022 else 30  # 216 total matches
    start_date = datetime(season, 3, 22)
    
    for i in range(num_matches):
        match_date = start_date + timedelta(days=i*2)
        team1, team2 = random.sample(active_teams, 2)
        city = random.choice(cities[:8] if season < 2022 else cities)
        venue = city_venue_map[city]
        
        toss_winner = random.choice([team1, team2])
        toss_decision = random.choice(['bat', 'field'])
        
        # Winner (toss winner slight 55% edge)
        if random.random() < 0.55:
            winner = toss_winner
        else:
            winner = team1 if toss_winner == team2 else team2
            
        result = 'normal'
        dl_applied = 0
        
        if random.random() < 0.5:
            win_by_runs = random.randint(1, 95)
            win_by_wickets = 0
        else:
            win_by_runs = 0
            win_by_wickets = random.randint(1, 9)
            
        player_of_match = random.choice(batsmen[:10] + bowlers[:10])
        umpire1 = "Aleem Dar"
        umpire2 = "Kumar Dharmasena"
        umpire3 = "Nitin Menon"
        
        match_records.append({
            'id': match_id,
            'season': season,
            'city': city if match_id % 30 != 0 else '',
            'date': match_date.strftime('%Y-%m-%d'),
            'team1': team1,
            'team2': team2,
            'toss_winner': toss_winner,
            'toss_decision': toss_decision,
            'result': result,
            'dl_applied': dl_applied,
            'winner': winner if match_id != 216 else '',
            'win_by_runs': win_by_runs,
            'win_by_wickets': win_by_wickets,
            'player_of_match': player_of_match,
            'venue': venue,
            'umpire1': umpire1,
            'umpire2': umpire2,
            'umpire3': umpire3
        })
        
        # Ball-by-Ball data
        for inning in [1, 2]:
            batting_team = team1 if inning == 1 else team2
            bowling_team = team2 if inning == 1 else team1
            
            batting_lineup = random.sample(batsmen, 7)
            bowling_lineup = random.sample(bowlers, 5)
            
            striker = batting_lineup[0]
            non_striker = batting_lineup[1]
            next_batsman_idx = 2
            
            for over in range(1, 21):
                bowler = bowling_lineup[(over - 1) % len(bowling_lineup)]
                
                for ball in range(1, 7):
                    rand_val = random.random()
                    
                    if rand_val < 0.35:
                        batsman_runs = 1
                        extra_runs = 0
                        dismissal_kind = ''
                        player_dismissed = ''
                    elif rand_val < 0.55:
                        batsman_runs = 0
                        extra_runs = 0
                        dismissal_kind = ''
                        player_dismissed = ''
                    elif rand_val < 0.70:
                        batsman_runs = 2
                        extra_runs = 0
                        dismissal_kind = ''
                        player_dismissed = ''
                    elif rand_val < 0.82:
                        batsman_runs = 4
                        extra_runs = 0
                        dismissal_kind = ''
                        player_dismissed = ''
                    elif rand_val < 0.90:
                        batsman_runs = 6
                        extra_runs = 0
                        dismissal_kind = ''
                        player_dismissed = ''
                    elif rand_val < 0.95:
                        batsman_runs = 0
                        extra_runs = 1
                        dismissal_kind = ''
                        player_dismissed = ''
                    else:
                        batsman_runs = 0
                        extra_runs = 0
                        dismissal_kind = random.choice(['caught', 'bowled', 'lbw', 'run out'])
                        player_dismissed = striker
                    
                    total_runs = batsman_runs + extra_runs
                    wide_runs = 1 if extra_runs > 0 and random.random() < 0.7 else 0
                    noball_runs = 1 if extra_runs > 0 and wide_runs == 0 else 0
                    bye_runs = 0
                    legbye_runs = 0
                    penalty_runs = 0
                    fielder = random.choice(batsmen) if dismissal_kind in ['caught', 'run out'] else ''
                    
                    delivery_records.append({
                        'match_id': match_id,
                        'inning': inning,
                        'batting_team': batting_team,
                        'bowling_team': bowling_team,
                        'over': over,
                        'ball': ball,
                        'batsman': striker,
                        'non_striker': non_striker,
                        'bowler': bowler,
                        'is_super_over': 0,
                        'wide_runs': wide_runs,
                        'bye_runs': bye_runs,
                        'legbye_runs': legbye_runs,
                        'noball_runs': noball_runs,
                        'penalty_runs': penalty_runs,
                        'batsman_runs': batsman_runs,
                        'extra_runs': extra_runs,
                        'total_runs': total_runs,
                        'player_dismissed': player_dismissed,
                        'dismissal_kind': dismissal_kind,
                        'fielder': fielder
                    })
                    
                    if player_dismissed:
                        if next_batsman_idx < len(batting_lineup):
                            striker = batting_lineup[next_batsman_idx]
                            next_batsman_idx += 1
                    else:
                        if batsman_runs in [1, 3, 5]:
                            striker, non_striker = non_striker, striker
                
                striker, non_striker = non_striker, striker
                
        match_id += 1

# Write matches.csv
match_headers = list(match_records[0].keys())
with open('matches.csv', 'w', newline='', encoding='utf-8') as f:
    writer = csv.DictWriter(f, fieldnames=match_headers)
    writer.writeheader()
    writer.writerows(match_records)

# Write deliveries.csv
delivery_headers = list(delivery_records[0].keys())
with open('deliveries.csv', 'w', newline='', encoding='utf-8') as f:
    writer = csv.DictWriter(f, fieldnames=delivery_headers)
    writer.writeheader()
    writer.writerows(delivery_records)

print(f"SUCCESS: Generated matches.csv ({len(match_records)} matches, seasons 2018-2026) and deliveries.csv ({len(delivery_records)} deliveries)")
