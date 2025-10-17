class GitHubAPI {
    constructor() {
        this.baseURL = 'https://api.github.com/users';
    }

    async getUserData(username) {
        try {
            const response = await fetch(`${this.baseURL}/${username}`);
            
            if (!response.ok) {
                throw new Error(`Erro na requisição: ${response.status} - ${response.statusText}`);
            }
            
            const userData = await response.json();
            
            return userData;
            
        } catch (error) {
            console.error('Erro ao buscar dados do usuário:', error);
            throw error;
        }
    }

    updateProfile(data) {
        try {
            const avatar = document.querySelector('.profile-avatar');
            avatar.src = data.avatar_url;
            avatar.alt = `Foto de ${data.name || data.login}`;

            const name = document.querySelector('.profile-name');
            name.textContent = data.name || data.login;

            const username = document.querySelector('.profile-username');
            username.textContent = `@${data.login}`;

            document.querySelector('.repos-count').textContent = data.public_repos;
            document.querySelector('.followers-count').textContent = data.followers;
            document.querySelector('.following-count').textContent = data.following;

            const profileLink = document.querySelector('.profile-link');
            profileLink.href = data.html_url;

        } catch (error) {
            console.error('Erro ao atualizar o perfil:', error);
            this.showError('Erro ao carregar dados do perfil');
        }
    }

    showError(message) {
        const header = document.querySelector('header');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.innerHTML = `
            <div class="container">
                <p>${message}</p>
                <button onclick="this.parentElement.parentElement.remove()">Fechar</button>
            </div>
        `;
        errorDiv.style.cssText = `
            background: #ff6b6b;
            color: white;
            padding: 10px;
            text-align: center;
            position: fixed;
            top: 0;
            width: 100%;
            z-index: 1000;
        `;
        header.parentNode.insertBefore(errorDiv, header);
    }
}

async function init() {
    const github = new GitHubAPI();
    const username = 'MateusZerinho';

    try {
        console.log('Buscando dados do usuário...');
        
        const userData = await github.getUserData(username);
        
        console.log('Dados recebidos:', userData);
        
        github.updateProfile(userData);
        
    } catch (error) {
        console.error('Erro na inicialização:', error);
        github.showError('Não foi possível carregar os dados do GitHub. Tente novamente mais tarde.');
    }
}

const style = document.createElement('style');
style.textContent = `
    .loading {
        opacity: 0.6;
    }
    
    .error-message button {
        background: white;
        color: #ff6b6b;
        border: none;
        padding: 5px 10px;
        margin-left: 10px;
        border-radius: 3px;
        cursor: pointer;
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', init);