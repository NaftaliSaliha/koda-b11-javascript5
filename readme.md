# Flowchart Menghitung Hasil Min, Max, Avg
```mermaid

flowchart TD

start@{ shape: sm-circ, label: "Start" }
nilai@{ shape: lean-r, label: "nilai" }
max@{ shape: rect, label: "max = 0" }
min@{ shape: rect, label: "min = 0" }
avg@{ shape: rect, label: "avg = 0" }
ini@{ shape: rect, label: "i = 0" }
for@{ shape: diam, label: "i < nilai.length" }
maxp@{ shape: diam, label: "nilai[i] > max" }
hasilmax@{ shape: rect, label: "max = nilai[i]" }
minp@{ shape: diam, label: "i == 0 || nilai[i] < min" }
hasilmin@{ shape: rect, label: "min = nilai[i]" }
avgp@{ shape: rect, label: "avg = avg + nilai[i]" }
ip@{ shape: rect, label: "i++" }
hasilavg@{ shape: rect, label: "avg = avg/i" }
printmax@{ shape: lean-r, label: "max" }
printmin@{ shape: lean-r, label: "min" }
printavg@{ shape: lean-r, label: "avg" }
stop@{ shape: fr-circ, label: "Stop" }

start --> nilai --> max --> min --> avg --> ini --> for
for -- ya --> maxp
maxp -- ya --> hasilmax --> minp 
minp -- ya --> hasilmin --> avgp --> ip --> for
for -- tidak --> hasilavg --> printmax --> printmin -->  printavg --> stop
```