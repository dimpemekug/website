---
title: "Aggiornare le app"
description: "La pagina Aggiornamenti di Recens: aggiornare un'app o tutte insieme, la coda, le versioni da ignorare e gli aggiornamenti automatici di Homebrew."
project: "recens"
order: 2
section: "Aggiornamenti"
---

La pagina **Aggiornamenti** elenca le app che hanno una versione più nuova. In cima leggi quante sono, quanto c'è da scaricare (quando le fonti lo dicono) e quando è stato fatto l'ultimo controllo. **Verifica aggiornamenti** ne fa uno subito, come <kbd>⌘</kbd> <kbd>R</kbd>.

## Aggiornare un'app

Ogni riga mostra la versione che hai e quella nuova. **Novità** apre le note di rilascio, se la fonte le pubblica. Il pulsante accanto dice cosa succede:

- **Aggiorna**: Recens scarica e installa la versione nuova. Se l'app è aperta la chiude e, alla fine, la riapre. Se non si chiude, per esempio perché c'è un documento da salvare, l'aggiornamento si ferma e lo puoi riprovare.
- **Apri nell'App Store**: apre la pagina dello store, dove premi tu Aggiorna. Con lo strumento `mas` Recens può fare anche questo passo: vedi [Fonti e controllo delle firme](/progetti/recens/docs/fonti-e-controllo-delle-firme).
- **Installa con Homebrew**: la versione nuova viene dal catalogo di Homebrew. L'app era installata a mano e da quel momento la gestisce Homebrew.

## Aggiorna tutto

**Aggiorna tutto** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>U</kbd>) mette in coda gli aggiornamenti che non chiedono una scelta, partendo dai più piccoli. Restano fuori, da fare uno per uno:

- le **versioni principali** segnalate da Sparkle, che potrebbero richiedere una nuova licenza;
- le app dell'**App Store**, se non usi `mas`;
- quelle che verrebbero sostituite con la versione del **catalogo** di Homebrew.

I lavori vanno uno alla volta, con l'avanzamento dello scaricamento quando se ne conosce la dimensione. Puoi togliere dalla coda quelli che non sono partiti; quello in corso arriva in fondo. Se esci da Recens mentre lavora, l'app propone di chiudersi a lavoro finito.

## Ignorare una versione o un'app

Nel menu **…** di una riga:

- **Ignora la versione** nasconde solo quella: la successiva torna a comparire.
- **Non controllare mai questa app** la esclude dai controlli.

Le scelte si annullano in **Impostazioni › App**, o dal filtro delle app ignorate con **Non ignorare più**.

## Aggiornamenti automatici

L'opzione **Installa da solo gli aggiornamenti di Homebrew** è spenta all'inizio. Accesa, dopo un controllo automatico Recens installa solo gli aggiornamenti minori (dalla 1.2 alla 1.9, non dalla 1 alla 2) delle app di Homebrew che in quel momento sono chiuse e che non hai ignorato. Con i controlli impostati su **A mano** non parte mai.

Le app di Sparkle e dell'App Store non si aggiornano mai senza un tuo clic.

## Quando qualcosa non va

Se una fonte non risponde, Recens mostra comunque gli altri risultati; **Mostra dettagli verifica** spiega quale controllo non è riuscito e perché. Dopo un controllo fallito riprova entro un'ora, al massimo tre volte di fila.

Un aggiornamento non riuscito resta in elenco con il motivo e il pulsante **Riprova**. Sotto la lista, e nella pagina **Cronologia**, trovi tutto quello che Recens ha fatto.
