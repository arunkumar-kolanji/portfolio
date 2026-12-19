// Gesture start/end times in assets/videos/character.mp4 (seconds).
window.VIDEO_SEGMENTS = {
  "wave": {
    "start": 0,
    "end": 7.773,
    "hold": 0.9,
    "label": "Smiles and waves with the right hand"
  },
  "talk": {
    "start": 7.833,
    "end": 15.773,
    "hold": 0.9,
    "label": "Hand in pocket, explaining with the other hand"
  },
  "raise": {
    "start": 15.833,
    "end": 23.607,
    "hold": 0.9,
    "label": "Raises a palm with a glowing orb above it"
  },
  "present": {
    "start": 23.667,
    "end": 31.44,
    "hold": 0.9,
    "label": "Presents with an open arm"
  },
  "point": {
    "start": 31.5,
    "end": 39.273,
    "hold": 0.9,
    "label": "Points along a timeline"
  },
  "welcome": {
    "start": 39.333,
    "end": 47.19,
    "hold": 0.9,
    "label": "Opens both arms in welcome"
  },
  "goodbye": {
    "start": 47.25,
    "end": 55.107,
    "hold": 0.9,
    "label": "Waves goodbye and nods"
  }
};

// Brand icons for the skills orbit (paths from Simple Icons, CC0). 24x24 viewBox.
window.ORBIT_ICONS = [
 {
  "label": "Search Console",
  "hex": "458CF5",
  "path": "M8.548 1.156L6.832 2.872v1.682h1.716zm0 3.398v.035H6.832v-.035H3.386L0 7.844v3.577h2.826V8.94c0-.525.429-.954.954-.954h16.476c.525 0 .954.43.954.954v2.48h2.754V7.844l-3.386-3.29H17.3v.035h-1.717v-.035zm7.035 0H17.3V2.872l-1.717-1.716zM8.679 1.188V2.84h6.773V1.188zm11.471 7.07a.834.834 0 00-.132.01l-.543.002c-5.216.014-10.432-.008-15.648.01-.435-.063-.794.436-.716.883v2.264h17.812c-.016-.888.045-1.782-.034-2.666-.104-.342-.427-.502-.739-.502zm-15.422.634a.689.698 0 01.689.698.689.698 0 01-.689.697.689.698 0 01-.688-.697.689.698 0 01.688-.698zm2.134 0a.689.698 0 01.689.698.689.698 0 01-.689.697.689.698 0 01-.688-.697.689.698 0 01.688-.698zM.036 11.645v9.156c0 1.05.858 1.908 1.907 1.908h.883V11.645zm21.174 0v11.064h.882c1.05 0 1.908-.858 1.908-1.908v-9.156zM4.057 13.133v6.85h6.137v-6.85zm13.243.021v3.777l-1.708.977-1.708-.977v-3.758a4.006 4.006 0 000 7.23v2.441h3.457v-2.442a4.006 4.006 0 00-.041-7.248zm-13.243 8.26v1.43h7.925v-1.43z"
 },
 {
  "label": "SEMrush",
  "hex": "FF642D",
  "path": "M20.698 11.911c0 .444-.226.516-.79.516-.596 0-.706-.1-.77-.554-.118-1.152-.896-2.13-2.201-2.24-.418-.034-.518-.19-.518-.706 0-.48.074-.708.446-.708 2.265.01 3.833 1.832 3.833 3.69v.002zm3.3 0c0-3.456-2.338-7.11-7.74-7.11H5.52c-.218 0-.354.11-.354.31 0 .109.082.209.156.26.388.31.97.654 1.73 1.036.743.372 1.323.616 1.903.852.246.1.336.208.336.344 0 .19-.136.308-.4.308H.372c-.254 0-.372.164-.372.326 0 .136.044.254.162.372.69.726 1.796 1.596 3.4 2.604 1.466.91 2.98 1.74 4.533 2.492.236.11.308.236.308.372-.008.154-.126.28-.4.28H4.1c-.216 0-.344.12-.344.3 0 .1.08.226.19.326.888.808 2.311 1.688 4.207 2.494 2.53 1.08 5.094 1.721 7.98 1.721 5.465 0 7.867-4.087 7.867-7.289l-.002.002zm-7.133 5.104c-2.794 0-5.132-2.276-5.132-5.114 0-2.794 2.33-5.04 5.132-5.04 2.863 0 5.111 2.24 5.111 5.04a5.086 5.086 0 0 1-5.111 5.114z"
 },
 {
  "label": "Instagram",
  "hex": "E4405F",
  "path": "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"
 },
 {
  "label": "Facebook",
  "hex": "0866FF",
  "path": "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"
 },
 {
  "label": "Google Ads",
  "hex": "4285F4",
  "path": "M3.9998 22.9291C1.7908 22.9291 0 21.1383 0 18.9293s1.7908-3.9998 3.9998-3.9998 3.9998 1.7908 3.9998 3.9998-1.7908 3.9998-3.9998 3.9998zm19.4643-6.0004L15.4632 3.072C14.3586 1.1587 11.9121.5028 9.9988 1.6074S7.4295 5.1585 8.5341 7.0718l8.0009 13.8567c1.1046 1.9133 3.5511 2.5679 5.4644 1.4646 1.9134-1.1046 2.568-3.5511 1.4647-5.4644zM7.5137 4.8438L1.5645 15.1484A4.5 4.5 0 0 1 4 14.4297c2.5597-.0075 4.6248 2.1585 4.4941 4.7148l3.2168-5.5723-3.6094-6.25c-.4499-.7793-.6322-1.6394-.5878-2.4784z"
 },
 {
  "label": "Meta Ads",
  "hex": "0467DF",
  "path": "M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"
 },
 {
  "label": "GA4",
  "hex": "E37400",
  "path": "M22.84 2.9982v17.9987c.0086 1.6473-1.3197 2.9897-2.967 2.9984a2.9808 2.9808 0 01-.3677-.0208c-1.528-.226-2.6477-1.5558-2.6105-3.1V3.1204c-.0369-1.5458 1.0856-2.8762 2.6157-3.1 1.6361-.1915 3.1178.9796 3.3093 2.6158.014.1201.0208.241.0202.3619zM4.1326 18.0548c-1.6417 0-2.9726 1.331-2.9726 2.9726C1.16 22.6691 2.4909 24 4.1326 24s2.9726-1.3309 2.9726-2.9726-1.331-2.9726-2.9726-2.9726zm7.8728-9.0098c-.0171 0-.0342 0-.0513.0003-1.6495.0904-2.9293 1.474-2.891 3.1256v7.9846c0 2.167.9535 3.4825 2.3505 3.763 1.6118.3266 3.1832-.7152 3.5098-2.327.04-.1974.06-.3983.0593-.5998v-8.9585c.003-1.6474-1.33-2.9852-2.9773-2.9882z"
 },
 {
  "label": "Canva",
  "hex": "00C4CC",
  "path": "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zM6.962 7.68c.754 0 1.337.549 1.405 1.2.069.583-.171 1.097-.822 1.406-.343.171-.48.172-.549.069-.034-.069 0-.137.069-.206.617-.514.617-.926.548-1.508-.034-.378-.308-.618-.583-.618-1.2 0-2.914 2.674-2.674 4.629.103.754.549 1.646 1.509 1.646.308 0 .65-.103.96-.24.5-.264.799-.47 1.097-.8-.073-.885.704-2.046 1.851-2.046.515 0 .926.205.96.583.068.514-.377.582-.514.582s-.378-.034-.378-.17c-.034-.138.309-.07.275-.378-.035-.206-.24-.274-.446-.274-.72 0-1.131.994-1.029 1.611.035.275.172.549.447.549.205 0 .514-.31.617-.755.068-.308.343-.514.583-.514.102 0 .17.034.205.171v.138c-.034.137-.137.548-.102.651 0 .069.034.171.17.171.092 0 .436-.18.777-.459.117-.59.253-1.298.253-1.357.034-.24.137-.48.617-.48.103 0 .171.034.205.171v.138l-.136.617c.445-.583 1.097-.994 1.508-.994.172 0 .309.102.309.274 0 .103 0 .274-.069.446-.137.377-.309.96-.412 1.474 0 .137.035.274.207.274.171 0 .685-.206 1.096-.754l.007-.004c-.002-.068-.007-.134-.007-.202 0-.411.035-.754.104-.994.068-.274.411-.514.617-.514.103 0 .205.069.205.171 0 .035 0 .103-.034.137-.137.446-.24.857-.24 1.269 0 .24.034.582.102.788 0 .034.035.069.07.069.068 0 .548-.445.89-1.028-.308-.206-.48-.549-.48-.96 0-.72.446-1.097.858-1.097.343 0 .617.24.617.72 0 .308-.103.65-.274.96h.102a.77.77 0 0 0 .584-.24.293.293 0 0 1 .134-.117c.335-.425.83-.74 1.41-.74.48 0 .924.205.959.582.068.515-.378.618-.515.618l-.002-.002c-.138 0-.377-.035-.377-.172 0-.137.309-.068.274-.376-.034-.206-.24-.275-.446-.275-.686 0-1.13.891-1.028 1.611.034.275.171.583.445.583.206 0 .515-.308.652-.754.068-.274.343-.514.583-.514.103 0 .17.034.205.171 0 .069 0 .206-.137.652-.17.308-.171.48-.137.617.034.274.171.48.309.583.034.034.068.102.068.102 0 .069-.034.138-.137.138-.034 0-.068 0-.103-.035-.514-.205-.72-.548-.789-.891-.205.24-.445.377-.72.377-.445 0-.89-.411-.96-.926a1.609 1.609 0 0 1 .075-.649c-.203.13-.422.203-.623.203h-.17c-.447.652-.927 1.098-1.27 1.303a.896.896 0 0 1-.377.104c-.068 0-.171-.035-.205-.104-.095-.152-.156-.392-.193-.667-.481.527-1.145.805-1.453.805-.343 0-.548-.206-.582-.55v-.376c.102-.754.377-1.2.377-1.337a.074.074 0 0 0-.069-.07c-.24 0-1.028.824-1.166 1.373l-.103.445c-.068.309-.377.515-.582.515-.103 0-.172-.035-.206-.172v-.137l.046-.233c-.435.31-.87.508-1.075.508-.308 0-.48-.172-.514-.412-.206.274-.445.412-.754.412-.352 0-.696-.24-.862-.593-.244.275-.523.553-.852.764-.48.309-1.028.549-1.68.549-.582 0-1.097-.309-1.371-.583-.412-.377-.651-.96-.686-1.509-.205-1.68.823-3.84 2.4-4.8.378-.205.755-.343 1.132-.343zm9.77 3.291c-.104 0-.172.172-.172.343 0 .274.137.583.309.755a1.74 1.74 0 0 0 .102-.583c0-.343-.137-.515-.24-.515z"
 },
 {
  "label": "HTML5",
  "hex": "E34F26",
  "path": "M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"
 },
 {
  "label": "React",
  "hex": "61DAFB",
  "path": "M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z"
 },
 {
  "label": "JavaScript",
  "hex": "F7DF1E",
  "path": "M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"
 }
];

/* =========================================================================
   Arun Kumar K — Portfolio (vanilla JavaScript, no dependencies)
   ========================================================================= */
(() => {
  'use strict';

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const smoothstep = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const isMobile = () => window.innerWidth < 1024;

  /** Shared live state */
  const state = {
    pointer: { x: 0, y: 0 }, // -1..1
    stage: 0, // continuous: section index + eased progress to the next
    section: '',
    atEnd: false,
  };
  const listeners = { section: [], end: [] };
  const emit = (name, v) => listeners[name].forEach((fn) => fn(v));

  const sections = $$('main > .section');
  const sectionIds = sections.map((s) => s.id);

  /* ---------------------------------------------------------------------
     Video character — seven Flow clips joined into /video/character.mp4.
     Each gesture starts and ends in the same neutral pose.
     --------------------------------------------------------------------- */
  // segment times are generated by tools/assemble-flow.mjs into js/segments.js
  const SEGMENTS = window.VIDEO_SEGMENTS;

  const character = (() => {
    const wrap = $('#character');
    const video = $('#characterVideo');
    const debug = new URLSearchParams(location.search).has('videodebug') ? $('#videoDebug') : null;
    if (debug) debug.hidden = false;
    const c = { seg: SEGMENTS.wave, phase: 'play', dir: -1, ready: false, timers: [], x: 22 };
    let readyResolve;
    const ready = new Promise((r) => (readyResolve = r));

    const clearTimers = () => {
      c.timers.forEach(clearTimeout);
      c.timers = [];
    };
    const play = () => video.play().catch(() => {});

    /** Switch segment: continuous when it starts where we are, otherwise a short dip-to-black cut. */
    function go(seg, force = false) {
      if (!c.ready || (!force && c.seg === seg)) return;
      clearTimers();
      const t = video.currentTime;
      const continuous = !force && Math.abs(seg.start - c.seg.end) < 0.12 && t > c.seg.end - c.seg.hold - 0.1;
      c.seg = seg;
      if (reduced) {
        video.currentTime = seg.end - 0.05;
        return;
      }
      if (continuous) {
        c.phase = 'play';
        if (t < seg.start) video.currentTime = seg.start;
        play();
        return;
      }
      c.phase = 'cut';
      wrap.classList.add('is-dipped');
      c.timers.push(
        setTimeout(() => {
          video.currentTime = seg.start;
          c.phase = 'play';
          play();
          c.timers.push(setTimeout(() => wrap.classList.remove('is-dipped'), 60));
        }, 180)
      );
    }

    function onReady() {
      if (c.ready) return;
      c.ready = true;
      video.currentTime = 0;
      if (reduced) video.currentTime = SEGMENTS.wave.end - 0.05;
      else play();
      readyResolve();
      schedule(); // deep links (e.g. /#experience) start on that section's gesture
    }
    function fail() {
      wrap.classList.add('is-fallback');
      readyResolve();
    }
    video.addEventListener('loadeddata', onReady);
    $$('source', video).at(-1).addEventListener('error', fail);
    video.addEventListener('error', fail);

    // section -> segment, settled briefly so flying past sections doesn't trigger a burst of cuts
    let settle;
    const target = () => (state.atEnd ? SEGMENTS.goodbye : SEGMENTS[$(`#${state.section || 'hero'}`).dataset.segment]);
    const schedule = () => {
      clearTimeout(settle);
      settle = setTimeout(() => go(target()), 160);
    };
    listeners.section.push(schedule);
    listeners.end.push(schedule);

    // playback + horizontal placement loop
    let last = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (c.ready && !reduced) {
        if (c.phase === 'play' && !video.seeking && video.currentTime >= c.seg.end - 0.02) {
          video.pause();
          c.phase = 'hold';
          c.dir = -1;
        } else if (c.phase === 'hold' && !video.seeking) {
          // gently rock over the final relaxed moment so he never freezes like a photo
          let t = video.currentTime + c.dir * dt * 0.5;
          const lo = c.seg.end - c.seg.hold;
          const hi = c.seg.end - 0.03;
          if (t <= lo) (t = lo), (c.dir = 1);
          if (t >= hi) (t = hi), (c.dir = -1);
          video.currentTime = t;
        }
      }
      // slide beside each section's content, following the continuous scroll stage
      const s = clamp(state.stage, 0, sections.length - 1);
      const i = Math.min(Math.floor(s), sections.length - 2);
      const f = s - i;
      const tx = isMobile() ? 0 : +sections[i].dataset.x * (1 - f) + +sections[i + 1].dataset.x * f;
      c.x += (tx - c.x) * Math.min(1, dt * 5);
      wrap.style.transform = `translate3d(calc(-50% + ${c.x.toFixed(2)}vw), 0, 0)`;
      if (debug) debug.textContent = `t=${video.currentTime.toFixed(2)}s  ${c.phase}  ${c.seg.label}`;
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    if (video.readyState >= 2) onReady();

    return {
      ready,
      /** current horizontal offset in vw (0 on mobile) */
      get x() {
        return c.x;
      },
      replay(seg) {
        go(seg, true);
      },
    };
  })();

  /* ---------------------------------------------------------------------
     Scroll system: active section + continuous stage value
     --------------------------------------------------------------------- */
  function updateScroll() {
    const vh = window.innerHeight;
    const center = window.scrollY + vh / 2;
    const centers = sections.map((el) => {
      const r = el.getBoundingClientRect();
      return r.top + window.scrollY + Math.min(r.height, vh) / 2;
    });
    let stage = 0;
    if (center >= centers.at(-1)) stage = centers.length - 1;
    else if (center > centers[0]) {
      for (let i = 0; i < centers.length - 1; i++) {
        if (center >= centers[i] && center < centers[i + 1]) {
          // hold while a section is centred, travel in between
          stage = i + smoothstep(0.2, 0.8, (center - centers[i]) / (centers[i + 1] - centers[i]));
          break;
        }
      }
    }
    state.stage = stage;

    let active = sectionIds[Math.round(stage)];
    for (const el of sections) {
      const r = el.getBoundingClientRect();
      if (r.top <= vh / 2 && r.bottom > vh / 2) active = el.id;
    }
    if (active !== state.section) {
      state.section = active;
      $$('[data-nav]').forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${active}`));
      $$('.nav a').forEach((a) => (a.getAttribute('href') === `#${active}` ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
      emit('section', active);
    }
    const atEnd = window.scrollY > 0 && window.scrollY >= document.documentElement.scrollHeight - vh - 4;
    if (atEnd !== state.atEnd) {
      state.atEnd = atEnd;
      emit('end', atEnd);
    }
    updateTimelines(vh);
  }
  let scrollQueued = false;
  const onScroll = () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      scrollQueued = false;
      updateScroll();
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ---------------------------------------------------------------------
     Navigation: real anchors, smooth scroll, mobile menu
     --------------------------------------------------------------------- */
  const menuBtn = $('#menuBtn');
  const mobileNav = $('#mobileNav');
  const setMenu = (open) => {
    mobileNav.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? '✕' : '☰';
  };
  menuBtn.addEventListener('click', () => setMenu(mobileNav.hidden));
  function scrollToId(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', id === 'hero' ? location.pathname + location.search : `#${id}`);
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    if (!document.getElementById(id)) return;
    e.preventDefault();
    setMenu(false);
    scrollToId(id);
  });

  /* ---------------------------------------------------------------------
     Reveal on scroll (and hide again when scrolled back above)
     --------------------------------------------------------------------- */
  function startReveals() {
    const items = $$('.reveal');
    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const delay = (Array.prototype.indexOf.call(en.target.parentNode.children, en.target) % 6) * 70;
            en.target.style.transitionDelay = `${delay}ms`;
            en.target.classList.add('is-visible');
          } else if (en.boundingClientRect.top > window.innerHeight) {
            en.target.style.transitionDelay = '0ms';
            en.target.classList.remove('is-visible');
          }
        });
      },
      { rootMargin: '0px 0px -24px 0px' }
    );
    items.forEach((el) => io.observe(el));
  }

  /* ---------------------------------------------------------------------
     Experience timeline: progress line + active milestones
     --------------------------------------------------------------------- */
  const timelines = $$('.timeline');
  function updateTimelines(vh) {
    timelines.forEach((tl) => {
      const r = tl.getBoundingClientRect();
      const p = clamp((vh * 0.62 - r.top) / r.height, 0, 1);
      tl.style.setProperty('--progress', p.toFixed(3));
    });
    $$('.milestone').forEach((m) => {
      const r = m.getBoundingClientRect();
      m.classList.toggle('is-active', r.top < vh * 0.62 && r.bottom > vh * 0.4);
    });
  }

  /* ---------------------------------------------------------------------
     Pointer (tilts the skills orbit), magnetic buttons, holographic tilt
     --------------------------------------------------------------------- */
  window.addEventListener(
    'pointermove',
    (e) => {
      state.pointer.x = (e.clientX / innerWidth) * 2 - 1;
      state.pointer.y = -((e.clientY / innerHeight) * 2 - 1);
    },
    { passive: true }
  );

  if (!touch && !reduced) {
    $$('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.transition = 'transform 0.2s ease-out';
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.35}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transition = 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)';
        el.style.transform = '';
      });
    });
    $$('.holo').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.transitionDelay = '0ms';
        el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg)`;
        el.style.setProperty('--mx', `${x * 100}%`);
        el.style.setProperty('--my', `${y * 100}%`);
      });
      el.addEventListener('pointerleave', () => {
        el.style.transitionDelay = '0ms';
        el.style.transform = '';
      });
    });
  }

  /* ---------------------------------------------------------------------
     Skills orbit: tool logos circling the character (CSS 3D, JS positions)
     --------------------------------------------------------------------- */
  (function orbit() {
    const root = $('#orbit');
    const icons = window.ORBIT_ICONS || [];
    if (!root || !icons.length) return;
    const skillsIndex = sectionIds.indexOf('skills');
    [1, 2].forEach(() => root.appendChild(Object.assign(document.createElement('div'), { className: 'orbit__ring' })));
    const rings = $$('.orbit__ring', root);
    const items = icons.map((ic, i) => {
      const el = document.createElement('div');
      el.className = 'orbit__item';
      const lum = parseInt(ic.hex.slice(0, 2), 16) * 0.3 + parseInt(ic.hex.slice(2, 4), 16) * 0.59 + parseInt(ic.hex.slice(4, 6), 16) * 0.11;
      const fill = lum < 60 ? '#e8ecff' : `#${ic.hex}`;
      el.innerHTML = `<span class="orbit__disc"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${fill}" d="${ic.path}"/></svg></span><span class="orbit__label">${ic.label}</span>`;
      root.appendChild(el);
      const ring = i % 2;
      return { el, ring, phase: (i / icons.length) * Math.PI * 2 * 1.618, y: [-140, 40][ring] + (i % 3) * 30, speed: ring ? 0.14 : 0.2 };
    });
    let vis = 0;
    let tiltX = 0;
    let tiltY = 0;
    let last = performance.now();
    function loop(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = Math.max(0, 1 - Math.abs(state.stage - skillsIndex) * 1.6);
      vis += (target - vis) * Math.min(1, dt * 4);
      root.classList.toggle('is-on', vis > 0.02);
      if (vis > 0.01) {
        const scale = isMobile() ? 0.6 : 1;
        const R = [Math.min(innerWidth * 0.26, 420), Math.min(innerWidth * 0.33, 520)].map((r) => r * scale);
        tiltX += (state.pointer.y * 0.25 - tiltX) * Math.min(1, dt * 3);
        tiltY += (state.pointer.x * 0.5 - tiltY) * Math.min(1, dt * 3);
        rings.forEach((r, k) => {
          r.style.width = r.style.height = `${R[k] * 2}px`;
          r.style.top = `${[-120, 60][k]}px`;
          r.style.opacity = String(vis * 0.6);
        });
        const time = reduced ? 0 : now / 1000;
        items.forEach((it, i) => {
          const emerge = smoothstep((i / items.length) * 0.5, 0.5 + (i / items.length) * 0.5, vis);
          const a = it.phase + time * it.speed + tiltY;
          const r = R[it.ring] * emerge;
          const z = Math.sin(a); // -1 back .. 1 front
          const x = Math.cos(a) * r;
          const y = it.y * emerge + z * r * 0.18 * (1 + tiltX) + Math.sin(time * 0.8 + i) * 6;
          const s = (0.75 + 0.25 * (z + 1) / 2) * emerge * scale;
          it.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
          it.el.style.opacity = (emerge * (0.45 + 0.55 * (z + 1) / 2)).toFixed(3);
          it.el.style.zIndex = z > 0 ? 3 : 0;
        });
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  })();

  /* ---------------------------------------------------------------------
     Overlays: résumé + developer terminal + certificate lightbox
     --------------------------------------------------------------------- */
  const resume = $('#resume');
  const terminal = $('#terminal');
  const certModalEl = $('#certModal');
  let lastFocus = null;
  function openOverlay(el, focusEl) {
    if (certModalEl?.classList.contains('show')) {
      window.bootstrap?.Modal.getInstance(certModalEl)?.hide();
    }
    const other = el === resume ? terminal : resume;
    if (!other.hidden) other.hidden = true;
    else lastFocus = document.activeElement;
    el.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    (focusEl || $('[data-close]', el)).focus();
  }
  function closeOverlay(el) {
    if (el.hidden) return;
    el.hidden = true;
    if (resume.hidden && terminal.hidden) document.documentElement.style.overflow = '';
    lastFocus?.focus?.();
  }
  [resume, terminal].forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target === el || e.target.closest('[data-close]')) closeOverlay(el);
    });
  });
  $$('[data-open-resume]').forEach((b) => b.addEventListener('click', () => openOverlay(resume)));
  $$('[data-open-terminal]').forEach((b) =>
    b.addEventListener('click', () => {
      setMenu(false);
      openOverlay(terminal, $('#terminalInput'));
    })
  );
  if (certModalEl) {
    const modalImg = $('#certModalImg');
    const modalTitle = $('#certModalTitle');
    const modalMeta = $('#certModalMeta');
    $$('.cert__preview').forEach((btn) => {
      btn.addEventListener('click', () => {
        const img = $('img', btn);
        if (!img || !modalImg) return;
        modalImg.src = img.currentSrc || img.src;
        modalImg.alt = img.alt;
        if (modalTitle) modalTitle.textContent = btn.dataset.certTitle || '';
        if (modalMeta) modalMeta.textContent = btn.dataset.certIssuer || '';
        window.bootstrap?.Modal.getOrCreateInstance(certModalEl).show();
      });
    });
    certModalEl.addEventListener('hidden.bs.modal', () => {
      if (modalImg) {
        modalImg.removeAttribute('src');
        modalImg.alt = '';
      }
    });
  }
  window.addEventListener('keydown', (e) => {
    const typing = ['INPUT', 'TEXTAREA'].includes(e.target.tagName);
    if (e.key === '`' && !typing && !certModalEl?.classList.contains('show')) {
      e.preventDefault();
      terminal.hidden ? openOverlay(terminal, $('#terminalInput')) : closeOverlay(terminal);
    }
    if (e.key === 'Escape') {
      closeOverlay(terminal);
      closeOverlay(resume);
      setMenu(false);
    }
  });

  // terminal commands read their answers from the page itself
  const out = $('#terminalOut');
  const input = $('#terminalInput');
  const cmdHistory = [];
  let hIndex = -1;
  const text = (el) => el.textContent.replace(/\s+/g, ' ').trim();
  const print = (line, cls = '') => {
    const p = document.createElement('p');
    if (cls) p.className = cls;
    p.textContent = line;
    out.appendChild(p);
  };
  const COMMANDS = {
    help: () =>
      [
        'help                 list commands',
        'whoami               who is this?',
        'skills               skills by category',
        'projects             selected work',
        'experience           work history',
        'education            education',
        'contact              how to reach me',
        `goto <section>       jump to ${sectionIds.join(' | ')}`,
        'wave | bye           ask Arun to wave',
        'resume               open the résumé',
        'clear | exit',
      ].forEach((l) => print(l)),
    whoami: () => {
      print(`${text($('.hero__name'))} — ${text($('.hero__title'))}`);
      print(text($('.hero__intro')));
    },
    skills: () => $$('#skills .skill').forEach((s) => print(`${text($('h3', s)).padEnd(28)} ${$$('li', s).map(text).join(', ')}`)),
    projects: () => $$('.project').forEach((p) => print(`${text($('h3', p)).padEnd(14)} ${$('a[href^="http"]', p)?.href ?? '(private)'}`)),
    experience: () =>
      $$('.job').forEach((j) => {
        print(text($('h3', j)) + ' · ' + text($('.mono', j)));
        $$('h4', j).forEach((h) => print('  • ' + text(h)));
      }),
    education: () => $$('.edu').forEach((e) => print(`${text($('h3', e))} — ${text($('h3 + p', e))}`)),
    contact: () => {
      print('email     arunkumar.kolanji22@gmail.com');
      print('linkedin  https://www.linkedin.com/in/arun-kumar-k-23a049213/');
      print('github    https://github.com/arunkumar-kolanji');
    },
    wave: () => {
      character.replay(SEGMENTS.wave);
      print('👋');
    },
    bye: () => {
      character.replay(SEGMENTS.goodbye);
      print('see you around!');
    },
    resume: () => {
      closeOverlay(terminal);
      openOverlay(resume);
    },
    clear: () => (out.innerHTML = ''),
    exit: () => closeOverlay(terminal),
    sudo: () => print('nice try 🙂', 'err'),
  };
  COMMANDS.hi = COMMANDS.hello = COMMANDS.wave;
  COMMANDS.goodbye = COMMANDS.bye;
  COMMANDS.quit = COMMANDS.exit;
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const raw = input.value.trim();
      if (!raw) return;
      print(raw, 'in');
      cmdHistory.unshift(raw);
      hIndex = -1;
      input.value = '';
      const [cmd, arg] = raw.toLowerCase().split(/\s+/);
      if (cmd === 'goto') {
        const targetId = arg?.replace(/^#/, '');
        if (sectionIds.includes(targetId)) {
          print(`navigating to #${targetId}`);
          closeOverlay(terminal);
          setTimeout(() => scrollToId(targetId), 200);
        } else print(`unknown section: ${arg || '(none)'}`, 'err');
      } else if (COMMANDS[cmd]) COMMANDS[cmd]();
      else print(`command not found: ${cmd}. Type "help".`, 'err');
      $('#terminalBody').scrollTop = 1e9;
    } else if (e.key === 'ArrowUp' && cmdHistory.length) {
      hIndex = Math.min(hIndex + 1, cmdHistory.length - 1);
      input.value = cmdHistory[hIndex];
    } else if (e.key === 'ArrowDown') {
      hIndex = Math.max(hIndex - 1, -1);
      input.value = hIndex >= 0 ? cmdHistory[hIndex] : '';
    }
  });
  $('#waveAgain').addEventListener('click', () => character.replay(SEGMENTS.goodbye));

  /* ---------------------------------------------------------------------
     Contact form → the visitor's email app (works on any static host)
     --------------------------------------------------------------------- */
  const form = $('#contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = ['name', 'email', 'message'].map((n) => form.elements[n]);
    let ok = true;
    fields.forEach((f) => {
      const valid = f.value.trim() && (f.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
      f.classList.toggle('is-invalid', !valid);
      if (!valid) ok = false;
    });
    const status = $('#formStatus');
    if (!ok) {
      status.textContent = 'Please fill in your name, a valid email and a message.';
      return;
    }
    const [name, email, message] = fields.map((f) => f.value.trim());
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:arunkumar.kolanji22@gmail.com?subject=${subject}&body=${body}`;
    status.textContent = 'Opening your email app with the message ready to send…';
  });

  /* ---------------------------------------------------------------------
     Section narration (Web Speech API)
     One button per section, docked under the character. Only the active
     section's button is shown, only one section speaks at a time, and
     leaving the section stops it.
     --------------------------------------------------------------------- */
  (function narration() {
    const synth = window.speechSynthesis;
    const supported = !!synth && 'SpeechSynthesisUtterance' in window;

    // What gets read: content blocks in document order. What doesn't: UI, decoration, labels.
    const SKIP = [
      '.narrate', '.badge', '.hint', '.btn', '.scroll-cue', '.chip-tag', 'figcaption', 'form', 'cite',
      '.eyebrow .muted', '.milestone__card .mono', '.contact-meta a', '[aria-hidden="true"]', '[data-narrate-skip]',
    ].join(',');
    const BLOCK = 'h1,h2,h3,h4,p,blockquote,li,.fact,ul.chips,.job__head .mono,[data-say]';
    const WHOLE = '.fact,ul.chips,[data-say]'; // read as one unit even though they contain other blocks
    const isBlock = (el) => el.matches(WHOLE) || (el.matches(BLOCK) && !el.querySelector('h1,h2,h3,h4,p'));
    const MONTHS = { Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', Jun: 'June', Jul: 'July', Aug: 'August', Sep: 'September', Sept: 'September', Oct: 'October', Nov: 'November', Dec: 'December' };
    const MAX_CHUNK = 180; // Chrome can silently drop very long utterances

    /** Turn on-screen typography into something that sounds right when spoken. */
    const speakable = (s) =>
      s
        .replace(/[↗↓→←↑✦▹]/g, '')
        .replace(/\bB\.Tech\b/g, 'B Tech')
        .replace(/\bPvt Ltd\b/g, 'Private Limited')
        .replace(/(\d)\+/g, '$1-plus')
        .replace(/\b(Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept?|Oct|Nov|Dec)\b(?= \d{4})/g, (m) => MONTHS[m])
        .replace(/(\d{4})\s*[—–-]\s*/g, '$1 to ')
        .replace(/(\d)\s*\/\s*(\d)/g, '$1 out of $2')
        .replace(/\s+\/\s+/g, ' or ')
        .replace(/(\w)\/(\w)/g, '$1 and $2')
        .replace(/\s*[—–]\s*/g, ', ')
        .replace(/\s*·\s*/g, ', ')
        .replace(/\s*&\s*/g, ' and ')
        .replace(/\s+/g, ' ')
        .replace(/\s+([,.!?:;])/g, '$1')
        .replace(/^[,\s]+|[,\s]+$/g, '');
    const asSentence = (s) => (/[.!?:]["”]?$/.test(s) ? s : `${s}.`);
    const asList = (items) => (items.length < 3 ? items.join(' and ') : `${items.slice(0, -1).join(', ')}, and ${items.at(-1)}`);
    const textOf = (el) => {
      if (!el) return '';
      const copy = el.cloneNode(true);
      copy.querySelectorAll(SKIP).forEach((n) => n.remove());
      return speakable(copy.textContent);
    };

    function blockText(el) {
      if (el.dataset.say !== undefined) return el.dataset.say;
      if (el.matches('ul.chips')) {
        const list = asList($$('li', el).map(textOf).filter(Boolean));
        return list && el.classList.contains('chips--accent') ? `Built with ${list}` : list;
      }
      if (el.matches('.fact')) return `${textOf($('p', el))}: ${textOf($('strong', el))}`;
      return textOf(el);
    }

    /** The section's narration script, split into short utterances at sentence boundaries. */
    function scriptFor(section) {
      const sentences = [];
      let carry = ''; // e.g. "Hello, I'm" flows straight into the name
      (function walk(el) {
        for (const child of el.children) {
          if (child.matches(SKIP)) continue;
          if (!isBlock(child)) {
            walk(child);
            continue;
          }
          const t = blockText(child);
          if (!t) continue;
          if ('narrateJoin' in child.dataset) {
            carry += `${t} `;
            continue;
          }
          sentences.push(...asSentence(carry + t).replace(/([.!?]["”]?)\s+/g, '$1\n').split('\n'));
          carry = '';
        }
      })(section);
      return sentences.reduce((chunks, s) => {
        const lastChunk = chunks.at(-1);
        if (lastChunk && lastChunk.length + s.length < MAX_CHUNK) chunks[chunks.length - 1] = `${lastChunk} ${s}`;
        else chunks.push(s);
        return chunks;
      }, []);
    }

    /* ---- voice: the most natural-sounding young male English voice available ---- */
    const MALE = ['andrew', 'brian', 'guy', 'christopher', 'eric', 'ryan', 'steffan', 'roger', 'davis', 'jason', 'tony', 'aaron', 'daniel', 'arthur', 'prabhat', 'ravi', 'rishi', 'thomas', 'oliver', 'alex', 'tom', 'evan', 'nathan', 'english male', 'david', 'mark', 'james', 'george', 'male'];
    const FEMALE = /\b(female|zira|aria|jenny|ava|emma|michelle|sonia|libby|natasha|clara|hazel|susan|heera|neerja|samantha|karen|moira|tessa|fiona|victoria|allison|kate|serena|catherine|joanna|salli|kimberly|ivy|amy|olivia|google us english)\b/;
    const NOVELTY = /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|junior|organ|superstar|trinoids|whisper|wobble|zarvox|ralph|bruce|fred|kathy|grandpa|grandma|rocko|shelley|eddy|reed|sandy|flo)\b/;
    function score(v) {
      const name = v.name.toLowerCase();
      let s = 0;
      if (NOVELTY.test(name)) s -= 100;
      if (FEMALE.test(name)) s -= 40;
      const m = MALE.findIndex((n) => new RegExp(`\\b${n}\\b`).test(name));
      if (m >= 0) s += 40 - m * 0.5; // earlier names sound younger / more natural
      if (/natural|neural|online|premium|enhanced|wavenet/.test(name)) s += 25;
      if (/^en[-_]us/i.test(v.lang)) s += 6;
      else if (/^en[-_](gb|au|ca|ie|nz)/i.test(v.lang)) s += 4;
      else if (/^en[-_]in/i.test(v.lang)) s += 3;
      return s;
    }
    let voice = null;
    function pickVoice() {
      const english = synth.getVoices().filter((v) => /^en([-_]|$)/i.test(v.lang));
      voice = english.sort((a, b) => score(b) - score(a))[0] || null;
    }

    /* ---- buttons ---- */
    const nameOf = (id) => (id === 'hero' ? 'Intro' : $(`.nav a[href="#${id}"]`)?.textContent.trim() || id);
    const MUTED_SPEAKER =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>';
    const buttons = new Map();
    const setState = (id, on) => {
      const b = buttons.get(id);
      if (!b) return;
      const name = nameOf(id);
      b.dataset.state = on ? 'playing' : 'idle';
      b.dataset.tip = on ? 'Stop audio' : 'Play audio';
      b.setAttribute('aria-label', on ? `Stop audio narration of the ${name} section` : `Play audio narration of the ${name} section`);
    };
    sections.forEach((section) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'narrate';
      b.innerHTML = `<span class="narrate__icon" aria-hidden="true">${MUTED_SPEAKER}</span><span class="narrate__wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span>`;
      section.appendChild(b);
      buttons.set(section.id, b);
      if (supported) {
        setState(section.id, false);
        b.addEventListener('click', () => (playing === section.id ? stop() : play(section)));
      } else {
        b.disabled = true;
        b.dataset.tip = 'Audio not supported in this browser';
        b.setAttribute('aria-label', 'Audio narration is not supported in this browser');
      }
    });

    /* ---- playback ---- */
    let playing = null; // section id
    let run = 0; // invalidates callbacks from a stopped narration
    let utterance = null; // kept referenced: Chrome can garbage-collect it mid-speech

    function stop() {
      run++;
      if (playing) setState(playing, false);
      playing = null;
      utterance = null;
      if (supported && (synth.speaking || synth.pending)) synth.cancel();
    }

    function play(section) {
      stop(); // never two sections at once
      const chunks = scriptFor(section);
      if (!chunks.length) return;
      if (!voice) pickVoice();
      const id = run;
      playing = section.id;
      setState(playing, true);
      let i = 0;
      const next = () => {
        if (id !== run) return;
        if (i >= chunks.length) return stop();
        utterance = new SpeechSynthesisUtterance(chunks[i++]);
        if (voice) utterance.voice = voice;
        utterance.lang = voice?.lang || 'en-US';
        utterance.rate = 0.98; // unhurried, conversational
        utterance.pitch = 1.03; // a touch brighter reads younger
        utterance.volume = 1;
        utterance.onend = next;
        utterance.onerror = (e) => {
          if (id === run && e.error !== 'interrupted' && e.error !== 'canceled') stop();
        };
        synth.speak(utterance);
      };
      synth.resume(); // clears a stuck paused state some browsers get into
      next(); // first utterance stays inside the click, which iOS Safari requires
    }

    /* ---- wiring ---- */
    if (supported) {
      pickVoice();
      if (synth.addEventListener) synth.addEventListener('voiceschanged', pickVoice);
      else synth.onvoiceschanged = pickVoice;
      document.addEventListener('visibilitychange', () => document.hidden && stop());
      window.addEventListener('pagehide', stop);
      window.addEventListener('keydown', (e) => e.key === 'Escape' && playing && stop());
    }
    listeners.section.push((active) => {
      buttons.forEach((b, id) => b.classList.toggle('is-current', id === active));
      if (playing && playing !== active) stop();
    });

    /* Pin the control beside the character's head (top-right), following him as he slides.
       The figure fills roughly the middle third of the video frame, head starting ~7% down,
       so this anchor clears him and his gestures. Box metrics are read on resize only
       (offset* ignore the per-frame transform), keeping the loop free of layout reads. */
    const ANCHOR = { right: 0.19, top: 0.05 }; // fractions of the character box, from its centre / top
    const GAP = 8;
    const wrap = $('#character');
    const header = $('.header__inner');
    let box = null;
    const measure = () => {
      box = {
        cx: wrap.offsetLeft, // left: 50%, so this is the centre once the -50% shift applies
        top: wrap.offsetTop,
        w: wrap.offsetWidth,
        h: wrap.offsetHeight,
        minTop: header.offsetHeight + GAP,
        size: buttons.get(sectionIds[0]).offsetWidth || 40,
      };
    };
    measure();
    window.addEventListener('resize', measure);
    let lastTransform = '';
    (function follow() {
      const cx = box.cx + (character.x / 100) * innerWidth;
      const x = clamp(cx + box.w * ANCHOR.right, GAP, innerWidth - box.size - GAP);
      const y = Math.max(box.top + box.h * ANCHOR.top, box.minTop);
      const t = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (t !== lastTransform) {
        buttons.forEach((btn) => (btn.style.transform = t));
        lastTransform = t;
      }
      requestAnimationFrame(follow);
    })();
  })();

  /* ---------------------------------------------------------------------
     Boot: loader waits for the first video frame (max 9s), then reveals
     --------------------------------------------------------------------- */
  $('#year').textContent = new Date().getFullYear();
  const loader = $('#loader');
  Promise.race([character.ready, new Promise((r) => setTimeout(r, 9000))]).then(() => {
    setTimeout(() => {
      loader.classList.add('is-done');
      setTimeout(() => loader.remove(), 1200);
      startReveals();
      updateScroll();
    }, 250);
  });
  updateScroll();
})();
