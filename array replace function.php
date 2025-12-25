<?php
$cars= ["bmw","honda","kia","huandia"];
$colors= ["black","green","orange","blue"];
$bikes=["hero","apache","royal"];

$all=array_replace($cars,$colors,$bikes);

echo"<pre>";
print_r ($all);
echo"</pre>";
?>