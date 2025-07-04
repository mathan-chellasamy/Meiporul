import os
os.system("git pull origin dev")
os.system("npm install")
os.system("npm run build")
os.system("sudo rm -rf /usr/share/nginx/mpt/html/*")
os.system("sudo cp -r build/* /usr/share/nginx/mpt/html/")
os.system("sudo systemctl restart nginx")
print("Frontend deployed and NGINX restarted.")
