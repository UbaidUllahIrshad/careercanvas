cat <<EOF >> ~/.ssh/config

Host virtual-mechanic
    HostName ${hostname}
    User ${user}
    IdentityFile ${identityfile}
EOF   