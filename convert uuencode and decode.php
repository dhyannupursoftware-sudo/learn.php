<?php

$ftr= "hello dhyan patel";

$ecode = convert_uuencode($ftr);
echo $ecode;

echo "<br>";

$dcode = convert_uudecode($ecode);
echo $dcode;


?>