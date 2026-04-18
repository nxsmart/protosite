<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>HACKED TERMINAL // MegaCorp Systems</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=VT323&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <div class="scanlines"></div>
  <div class="container">
    <header>
      <div class="logo">[ HACKED_TERMINAL v2.4.1 ]</div>
      <div class="status-bar">
        <span class="blink">&#9632;</span> LIVE CONNECTION &nbsp;|&nbsp;
        TARGET: <span class="highlight">MEGACORP_MAINFRAME</span> &nbsp;|&nbsp;
        STATUS: <span class="danger">HOSTILE</span>
      </div>
    </header>

    <main>
      <div class="landing">
        <pre class="ascii-art">
 ██╗  ██╗ █████╗  ██████╗██╗  ██╗███████╗██████╗
 ██║  ██║██╔══██╗██╔════╝██║ ██╔╝██╔════╝██╔══██╗
 ███████║███████║██║     █████╔╝ █████╗  ██║  ██║
 ██╔══██║██╔══██║██║     ██╔═██╗ ██╔══╝  ██║  ██║
 ██║  ██║██║  ██║╚██████╗██║  ██╗███████╗██████╔╝
 ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═════╝</pre>

        <div class="terminal-window" style="width:100%;max-width:640px;">
          <div class="terminal-bar">
            <span class="dot red"></span>
            <span class="dot yellow"></span>
            <span class="dot green"></span>
            <span class="terminal-title">root@megacorp ~ %</span>
          </div>
          <div class="terminal-body" id="boot-text">
            <p>> Initializing intrusion sequence...</p>
            <p>> Target acquired: <span class="highlight">MEGACORP MAINFRAME</span></p>
            <p>> Security layers detected: <span class="danger">5</span></p>
            <p>> Each layer is protected by an encrypted puzzle.</p>
            <p>> Solve all 5 to reach root access.</p>
            <p>> Warning: One wrong move and they'll know you're here.</p>
            <p class="blink">> Awaiting operator input...<span class="cursor">_</span></p>
          </div>
        </div>

        <a href="puzzle.html?level=1" class="btn-start">&gt;&gt; BEGIN INTRUSION &lt;&lt;</a>
      </div>
    </main>

    <footer>
      <span>ENCRYPTED TUNNEL ACTIVE</span> &nbsp;//&nbsp;
      <span>LOCATION: SPOOFED</span> &nbsp;//&nbsp;
      <span>TRACE PROTECTION: ON</span>
    </footer>
  </div>

  <script>
    document.addEventListener('DOMContentLoaded', function () {
      const lines = document.querySelectorAll('#boot-text p');
      lines.forEach((line, i) => {
        line.style.opacity = '0';
        setTimeout(() => {
          line.style.transition = 'opacity 0.25s';
          line.style.opacity = '1';
        }, i * 380);
      });
    });
  </script>
</body>
</html>
