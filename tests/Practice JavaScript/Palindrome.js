let str = 'JAHAJe'
 str1 = ''
 

for (let i=0;i < str.length;i++)
{
    str1 = str.charAt(i) + str1
}
if ( str1==str)
(
    console.log("Palindrome")
)
else
( console.log ("not palindrome")
)
