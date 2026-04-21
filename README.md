# Calcolatrice-JavaScript

Calcolatrice scritta in JavaScript con interfaccia grafica moderna in HTML e CSS. Layout standard con funzionalità avanzate.

## Funzionalità

- ✅ Operazioni matematiche di base (+, -, ×, ÷)
- ✅ Radice quadrata (√)
- ✅ Calcolo esponenziale (^)
- ✅ Numeri decimali
- ✅ Cancellazione dell'ultimo carattere (⌫)
- ✅ Azzeramento del display (C)
- ✅ Layout standard 4×5 professionale
- ✅ Interfaccia moderna con gradiente e animazioni

## Layout

La calcolatrice segue il layout standard:

```
┌─────────────────────┐
│        0            │  Display
├─────┬─────┬─────┬─────┤
│  C  │  ⌫  │  √  │  ^  │  Operazioni speciali
├─────┼─────┼─────┼─────┤
│  7  │  8  │  9  │  ÷  │
├─────┼─────┼─────┼─────┤
│  4  │  5  │  6  │  ×  │
├─────┼─────┼─────┼─────┤
│  1  │  2  │  3  │  -  │
├─────┼─────┼─────┼─────┤
│  0  │  .  │  =  │  +  │
└─────┴─────┴─────┴─────┘
```

## Come utilizzare

### Operazioni di base
1. Inserisci il primo numero
2. Seleziona un'operazione (+, -, ×, ÷)
3. Inserisci il secondo numero
4. Premi `=` per visualizzare il risultato

### Radice quadrata
1. Inserisci il numero
2. Premi il pulsante `√`
3. Il risultato viene mostrato istantaneamente

### Calcolo esponenziale
1. Inserisci la base
2. Premi il pulsante `^`
3. Inserisci l'esponente
4. Premi `=` per il risultato

## Pulsanti speciali

| Pulsante | Funzione |
|----------|----------|
| **C** | Azzera completamente il display (ritorna a 0) |
| **⌫** | Elimina l'ultimo numero/carattere inserito |
| **√** | Calcola la radice quadrata del numero |
| **^** | Operatore per il calcolo esponenziale |
| **=** | Calcola il risultato dell'operazione |

## Esempi di utilizzo

### Somma: 7 + 5 = 12
```
7 → + → 5 → = → 12
```

### Radice quadrata: √16 = 4
```
16 → √ → 4
```

### Esponenziale: 2³ = 8
```
2 → ^ → 3 → = → 8
```

### Divisione: 20 ÷ 4 = 5
```
20 → ÷ → 4 → = → 5
```

## Tecnologie utilizzate

- **HTML5**: Struttura semantica
- **CSS3**: Styling con gradiente lineare e animazioni hover
- **JavaScript Vanilla**: Logica di calcolo e gestione degli eventi

## Colori utilizzati

- **Numeri**: Grigio (#333)
- **Operazioni**: Arancione (#ff9f0a)
- **Funzioni speciali** (√, ^): Blu (#00b4db) e Viola (#9b59b6)
- **Uguale**: Verde (#34c759)

## Come aprire

1. Scaricare i file del progetto
2. Aprire `index.html` con il tuo browser preferito
3. La calcolatrice è pronta all'uso!
