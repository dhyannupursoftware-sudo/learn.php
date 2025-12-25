<?php

$food = array("mango","orange","banana","greph");


echo "<b> current :</b>" . current($food) ."<br>";
echo "<b> key :</b>" . key($food) . "<br>";
echo " <b> pos :</b>". current($food) . "<br>";

echo "<br>";

next($food);

echo "<b> current :</b>" . current($food) ."<br>";
echo "<b> key :</b>" . key($food) . "<br>";
echo " <b> pos :</b>". current($food) . "<br>";

echo "<br>";

next($food);

echo "<b> current :</b>" . current($food) ."<br>";
echo "<b> key :</b>" . key($food) . "<br>";
echo " <b> pos :</b>". current($food) . "<br>";


?>