"""Trilha da amostra do Fiverr: noite, ladrão, relógio, vitória, corrida."""
import sys
sys.path.insert(0, "../_lib")
from som import *
end = TL["duration"]; five, now, win = S(3) + 2.35, S(3) + 3.83, S(4) + 2.24
pad(0, S(3), [55.0, 82.41, 110.0], 0.07, fi=0.2, fo=0.4)
walk = [110.0, 130.81, 146.83, 155.56, 164.81, 155.56, 146.83, 130.81]
tt, k = 0.3, 0
while tt < S(3) - 0.3:
    put(tt, pluck(walk[k % 8], dur=0.3, decay=14), 0.08); tt += 0.3; k += 1
put(0.15, thud(), 0.2); put(0.4, thud(), 0.3)
put(0.8, whoosh(0.8), 0.12); put(S(2) + 0.75, pluck(392.0, dur=0.3, decay=12), 0.1)
for c in (S(3), S(4), S(5)): put(c - 0.4, whoosh(0.45), 0.12)
pad(S(3) - 0.2, S(4), F, 0.06, fi=0.3, fo=0.3)
chime(S(3) + 1.0, 0.05); chime(five, 0.09)
tt = five + 0.3
while tt < now: put(tt, hat(), 0.12); tt += 0.25
put(now, boom(1.5, 90, 45, 2.5), 0.4)
arp(now, end - 0.6, [C, G, Am, F], 120, 0.055); beat(now, end - 0.7, 120, 0.16)
pad(now, end, [65.41] + C, 0.07, fi=0.3, fo=0.8, bright=0.25)
put(win, tone([1046.5, 1318.5, 1567.98], 0.9, 4), 0.1)
put(win + 1.1, sweep(1.0, 600, 200), 0.05)
put(S(5) + 0.9, tone([1046.5, 1318.5, 1567.98, 2093.0], 1.4, 2.5), 0.11)
save()
